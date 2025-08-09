// Import from our custom types file as fallback
import type { PaymentWidgetInstance, loadTossPayments } from '../types/payments'

// Try to import from the actual SDK, fallback to our types
let loadTossPaymentsFunc: typeof loadTossPayments
try {
  const sdk = require('@tosspayments/payment-sdk')
  loadTossPaymentsFunc = sdk.loadTossPayments || sdk.default?.loadTossPayments
} catch {
  // Fallback for development
  loadTossPaymentsFunc = async () => ({} as PaymentWidgetInstance)
}
import { createSupabaseBrowser } from './supabase'

// Subscription plans
export const SUBSCRIPTION_PLANS = {
  premium: {
    id: 'premium',
    name: 'Premium',
    price: 29900, // 29,900원
    displayPrice: '29,900원',
    features: [
      '모든 AI 기초 과정 접근',
      '실습 프로젝트 무제한',
      '1:1 멘토링 월 2회',
      '커뮤니티 액세스',
      '수료증 발급'
    ],
    popular: true
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99900, // 99,900원
    displayPrice: '99,900원',
    features: [
      'Premium 모든 혜택',
      '고급 AI 과정 접근',
      '팀 대시보드',
      '우선 기술 지원',
      '맞춤 교육 과정',
      '기업용 분석 도구'
    ],
    popular: false
  }
} as const

export type SubscriptionPlan = keyof typeof SUBSCRIPTION_PLANS

// Toss Payments integration
export class TossPaymentManager {
  private tossPayments: PaymentWidgetInstance | null = null
  private clientKey: string

  constructor() {
    this.clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || ''
  }

  // Initialize Toss Payments
  async initialize() {
    if (!this.clientKey) {
      throw new Error('Toss Payments client key is not configured')
    }

    this.tossPayments = await loadTossPaymentsFunc(this.clientKey)
    return this.tossPayments
  }

  // Create payment widget
  async createPaymentWidget(amount: number, orderId: string) {
    if (!this.tossPayments) {
      await this.initialize()
    }

    const paymentWidget = this.tossPayments?.renderPaymentMethods({
      selector: '#payment-widget',
      variantKey: 'DEFAULT'
    }, amount)

    return paymentWidget
  }

  // Process payment
  async processPayment(params: {
    paymentKey: string
    orderId: string
    amount: number
  }) {
    const response = await fetch('/api/payments/confirm', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    })

    if (!response.ok) {
      throw new Error('Payment processing failed')
    }

    return response.json()
  }

  // Generate order ID
  generateOrderId(userId: string, planId: string): string {
    const timestamp = new Date().getTime()
    const random = Math.floor(Math.random() * 1000)
    return `${planId}_${userId.slice(0, 8)}_${timestamp}_${random}`
  }
}

// Payment utilities
export const paymentUtils = {
  // Format price for display
  formatPrice: (amount: number): string => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      minimumFractionDigits: 0
    }).format(amount)
  },

  // Validate payment amount
  validateAmount: (planId: SubscriptionPlan, amount: number): boolean => {
    const plan = SUBSCRIPTION_PLANS[planId]
    return plan && plan.price === amount
  },

  // Get plan by ID
  getPlan: (planId: SubscriptionPlan) => {
    return SUBSCRIPTION_PLANS[planId] || null
  },

  // Calculate discount if applicable
  calculateDiscount: (originalAmount: number, discountPercent: number = 0): number => {
    if (discountPercent <= 0) return originalAmount
    return Math.floor(originalAmount * (1 - discountPercent / 100))
  }
}

// Database payment operations
export const paymentDatabase = {
  // Create payment record
  async createPayment(paymentData: {
    userId: string
    paymentKey: string
    orderId: string
    amount: number
    subscriptionTier: 'premium' | 'enterprise'
  }) {
    const supabase = createSupabaseBrowser()
    
    const { data, error } = await supabase
      .from('payments')
      .insert({
        user_id: paymentData.userId,
        payment_key: paymentData.paymentKey,
        order_id: paymentData.orderId,
        amount: paymentData.amount,
        subscription_tier: paymentData.subscriptionTier,
        status: 'pending'
      })
      .select()
      .single()

    return { data, error }
  },

  // Update payment status
  async updatePaymentStatus(paymentKey: string, status: 'completed' | 'failed' | 'cancelled') {
    const supabase = createSupabaseBrowser()
    
    const { data, error } = await supabase
      .from('payments')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('payment_key', paymentKey)
      .select()
      .single()

    return { data, error }
  },

  // Get user payments
  async getUserPayments(userId: string) {
    const supabase = createSupabaseBrowser()
    
    const { data, error } = await supabase
      .from('payments')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    return { data, error }
  },

  // Update user subscription tier
  async updateUserSubscription(userId: string, tier: 'free' | 'premium' | 'enterprise') {
    const supabase = createSupabaseBrowser()
    
    const { data, error } = await supabase
      .from('profiles')
      .update({ 
        subscription_tier: tier,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single()

    return { data, error }
  }
}

// Webhook utilities for payment confirmation
export const webhookUtils = {
  // Verify webhook signature (implement based on Toss Payments documentation)
  verifyWebhookSignature: (payload: string, signature: string, secret: string): boolean => {
    // Implementation depends on Toss Payments webhook signature verification
    // This is a placeholder - implement according to Toss documentation
    return true
  },

  // Process successful payment webhook
  async processSuccessfulPayment(paymentData: {
    paymentKey: string
    orderId: string
    amount: number
  }) {
    // Update payment status
    await paymentDatabase.updatePaymentStatus(paymentData.paymentKey, 'completed')

    // Extract user ID and subscription tier from order ID
    const orderParts = paymentData.orderId.split('_')
    if (orderParts.length >= 3) {
      const planId = orderParts[0] as SubscriptionPlan
      const userIdPrefix = orderParts[1]
      
      // Update user subscription (you may need to store full user ID mapping)
      // This is a simplified version - in production, you'd need better order tracking
      if (planId in SUBSCRIPTION_PLANS) {
        // Implementation would require proper user ID resolution
        console.log(`Payment confirmed for plan: ${planId}, user prefix: ${userIdPrefix}`)
      }
    }
  }
}