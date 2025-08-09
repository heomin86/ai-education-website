import { NextRequest, NextResponse } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { paymentDatabase, paymentUtils } from '@/lib/payments'
import { rateLimiters, getClientIdentifier } from '@/lib/rate-limit'
import { security, auditLogger, securityHeaders } from '@/lib/security'

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientId = getClientIdentifier(request)
    const rateLimitResult = rateLimiters.payment.check(clientId)
    
    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Rate limit exceeded' },
        { 
          status: 429,
          headers: {
            ...securityHeaders,
            'X-RateLimit-Limit': rateLimitResult.limit.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'X-RateLimit-Reset': rateLimitResult.reset.toISOString(),
          }
        }
      )
    }

    const { paymentKey, orderId, amount } = await request.json()

    // Input validation and sanitization
    if (!paymentKey || !orderId || !amount) {
      return NextResponse.json(
        { error: 'Missing required payment parameters' },
        { status: 400, headers: securityHeaders }
      )
    }

    // Sanitize inputs
    const sanitizedPaymentKey = security.sanitizeInput(paymentKey)
    const sanitizedOrderId = security.sanitizeInput(orderId)
    
    // Validate payment amount is a positive number
    if (typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid payment amount' },
        { status: 400, headers: securityHeaders }
      )
    }

    // Verify user is authenticated
    const cookieStore = cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookieStore.get(name)?.value
          },
          set(name: string, value: string, options: CookieOptions) {
            cookieStore.set({ name, value, ...options })
          },
          remove(name: string, options: CookieOptions) {
            cookieStore.set({ name, value: '', ...options })
          },
        },
      }
    )
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      await auditLogger.logSecurityEvent({
        userId: undefined,
        action: 'payment_confirm_unauthorized',
        resource: 'payment',
        ip: clientId,
        timestamp: new Date()
      })
      
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401, headers: securityHeaders }
      )
    }

    // Extract plan information from order ID
    const orderParts = orderId.split('_')
    const planId = orderParts[0]

    // Validate amount against plan
    if (!paymentUtils.validateAmount(planId as any, amount)) {
      await auditLogger.logSecurityEvent({
        userId: user.id,
        action: 'payment_amount_validation_failed',
        resource: 'payment',
        ip: clientId,
        timestamp: new Date(),
        metadata: { planId, amount, orderId: sanitizedOrderId }
      })
      
      return NextResponse.json(
        { error: 'Invalid payment amount' },
        { status: 400, headers: securityHeaders }
      )
    }

    // Confirm payment with Toss Payments API
    const tossResponse = await fetch('https://api.tosspayments.com/v1/payments/confirm', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${Buffer.from(`${process.env.TOSS_SECRET_KEY}:`).toString('base64')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        paymentKey: sanitizedPaymentKey,
        orderId: sanitizedOrderId,
        amount,
      }),
    })

    const tossData = await tossResponse.json()

    if (!tossResponse.ok) {
      console.error('Toss Payments error:', tossData)
      
      // Log payment failure
      await auditLogger.logPaymentEvent(
        user.id, 
        'payment_confirmation_failed', 
        amount,
        clientId
      )
      
      // Update payment status to failed
      await paymentDatabase.updatePaymentStatus(sanitizedPaymentKey, 'failed')

      return NextResponse.json(
        { error: tossData.message || 'Payment confirmation failed' },
        { status: 400, headers: securityHeaders }
      )
    }

    // Payment successful - update database
    await paymentDatabase.updatePaymentStatus(sanitizedPaymentKey, 'completed')

    // Update user subscription tier
    const subscriptionTier = planId === 'premium' ? 'premium' : 'enterprise'
    await paymentDatabase.updateUserSubscription(user.id, subscriptionTier)

    // Log successful payment
    await auditLogger.logPaymentEvent(
      user.id, 
      'payment_confirmation_success', 
      amount,
      clientId
    )

    // Return success response
    return NextResponse.json({
      success: true,
      payment: tossData,
      subscriptionTier,
    }, { headers: securityHeaders })

  } catch (error) {
    console.error('Payment confirmation error:', error)
    
    // Log server error
    await auditLogger.logSecurityEvent({
      action: 'payment_confirm_server_error',
      resource: 'payment',
      ip: getClientIdentifier(request),
      timestamp: new Date(),
      metadata: { error: error instanceof Error ? error.message : 'Unknown error' }
    })
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: securityHeaders }
    )
  }
}