import { NextRequest, NextResponse } from 'next/server'
import { paymentDatabase, webhookUtils } from '@/lib/payments'

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const signature = request.headers.get('toss-signature')

    if (!signature) {
      return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
    }

    // Verify webhook signature
    const isValidSignature = webhookUtils.verifyWebhookSignature(
      body,
      signature,
      process.env.TOSS_SECRET_KEY || ''
    )

    if (!isValidSignature) {
      console.error('Invalid webhook signature')
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
    }

    const webhookData = JSON.parse(body)
    const { eventType, data } = webhookData

    console.log('Received webhook:', eventType, data)

    switch (eventType) {
      case 'PAYMENT_COMPLETED':
        await handlePaymentCompleted(data)
        break
      
      case 'PAYMENT_FAILED':
        await handlePaymentFailed(data)
        break
      
      case 'PAYMENT_CANCELLED':
        await handlePaymentCancelled(data)
        break
      
      default:
        console.log('Unhandled webhook event:', eventType)
    }

    return NextResponse.json({ received: true })

  } catch (error) {
    console.error('Webhook processing error:', error)
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    )
  }
}

async function handlePaymentCompleted(paymentData: any) {
  try {
    const { paymentKey, orderId, amount } = paymentData

    // Update payment status
    await paymentDatabase.updatePaymentStatus(paymentKey, 'completed')

    // Process successful payment
    await webhookUtils.processSuccessfulPayment({
      paymentKey,
      orderId,
      amount,
    })

    console.log('Payment completed webhook processed:', paymentKey)
  } catch (error) {
    console.error('Error processing payment completed webhook:', error)
  }
}

async function handlePaymentFailed(paymentData: any) {
  try {
    const { paymentKey } = paymentData

    // Update payment status
    await paymentDatabase.updatePaymentStatus(paymentKey, 'failed')

    console.log('Payment failed webhook processed:', paymentKey)
  } catch (error) {
    console.error('Error processing payment failed webhook:', error)
  }
}

async function handlePaymentCancelled(paymentData: any) {
  try {
    const { paymentKey } = paymentData

    // Update payment status
    await paymentDatabase.updatePaymentStatus(paymentKey, 'cancelled')

    console.log('Payment cancelled webhook processed:', paymentKey)
  } catch (error) {
    console.error('Error processing payment cancelled webhook:', error)
  }
}