'use client'

import { useState, useEffect } from 'react'
import { X, CreditCard, Shield, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { 
  SUBSCRIPTION_PLANS, 
  TossPaymentManager, 
  paymentDatabase,
  type SubscriptionPlan 
} from '@/lib/payments'
import type { AuthUser } from '@/lib/auth'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  planId: SubscriptionPlan
  user: AuthUser | null
}

export function PaymentModal({ isOpen, onClose, planId, user }: PaymentModalProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [paymentWidget, setPaymentWidget] = useState<any>(null)
  const [orderId, setOrderId] = useState<string>('')
  const [error, setError] = useState<string>('')

  const plan = SUBSCRIPTION_PLANS[planId]
  const paymentManager = new TossPaymentManager()

  useEffect(() => {
    if (isOpen && user) {
      initializePayment()
    }
  }, [isOpen, user])

  const initializePayment = async () => {
    if (!user || !plan) return

    try {
      setIsLoading(true)
      setError('')

      // Generate order ID
      const newOrderId = paymentManager.generateOrderId(user.id, planId)
      setOrderId(newOrderId)

      // Create payment record in database
      await paymentDatabase.createPayment({
        userId: user.id,
        paymentKey: '', // Will be updated after payment
        orderId: newOrderId,
        amount: plan.price,
        subscriptionTier: planId
      })

      // Initialize Toss Payments widget
      const widget = await paymentManager.createPaymentWidget(plan.price, newOrderId)
      setPaymentWidget(widget)

    } catch (error) {
      console.error('Payment initialization error:', error)
      setError('결제 초기화에 실패했습니다. 잠시 후 다시 시도해주세요.')
    } finally {
      setIsLoading(false)
    }
  }

  const handlePayment = async () => {
    if (!paymentWidget || !orderId || !user) return

    try {
      setIsLoading(true)
      setError('')

      // Request payment
      await paymentWidget.requestPayment({
        orderId,
        orderName: `${plan.name} 구독`,
        customerName: user.user_metadata?.full_name || user.email,
        customerEmail: user.email,
        successUrl: `${window.location.origin}/payments/success`,
        failUrl: `${window.location.origin}/payments/fail`,
      })

    } catch (error: any) {
      console.error('Payment request error:', error)
      setError(error.message || '결제 요청에 실패했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-background border border-border rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold">{plan.name} 플랜 결제</h2>
            <p className="text-muted-foreground mt-1">
              안전하고 빠른 결제를 위해 토스페이먼츠를 사용합니다
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Plan Summary */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-semibold text-lg">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">월간 구독</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">
                  ₩{(plan.price / 100).toLocaleString()}
                </div>
                <p className="text-sm text-muted-foreground">월</p>
              </div>
            </div>
            
            {/* Features */}
            <div className="space-y-2">
              <p className="text-sm font-medium">포함된 혜택:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment Widget Container */}
          {!isLoading && !error && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <h3 className="font-medium">결제 방법 선택</h3>
              </div>
              
              {/* Toss Payments Widget will be rendered here */}
              <div id="payment-widget" className="min-h-[300px]" />
            </div>
          )}

          {/* Loading state */}
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="ml-3 text-muted-foreground">결제 정보를 준비하는 중...</span>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm">{error}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={initializePayment}
                className="mt-3"
              >
                다시 시도
              </Button>
            </div>
          )}

          {/* Security & Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
            <div className="flex items-center space-x-2">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-xs text-muted-foreground">SSL 보안</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-blue-600" />
              <span className="text-xs text-muted-foreground">즉시 활성화</span>
            </div>
            <div className="flex items-center space-x-2">
              <CreditCard className="h-4 w-4 text-purple-600" />
              <span className="text-xs text-muted-foreground">카드정보 미저장</span>
            </div>
          </div>

          {/* Terms */}
          <div className="text-xs text-muted-foreground space-y-1">
            <p>
              • 결제 완료 후 즉시 {plan.name} 플랜의 모든 기능을 이용할 수 있습니다.
            </p>
            <p>
              • 구독은 언제든지 취소할 수 있으며, 취소 시 다음 결제일부터 중단됩니다.
            </p>
            <p>
              • 7일 내 100% 환불 보장 정책이 적용됩니다.
            </p>
            <p>
              결제를 진행하시면{' '}
              <a href="/terms" className="text-primary hover:underline">이용약관</a>
              {' '}및{' '}
              <a href="/privacy" className="text-primary hover:underline">개인정보처리방침</a>
              에 동의하는 것으로 간주됩니다.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t bg-muted/25">
          <div className="text-sm text-muted-foreground">
            총 결제 금액: <span className="font-semibold text-foreground">₩{(plan.price / 100).toLocaleString()}</span>
          </div>
          <div className="space-x-3">
            <Button variant="outline" onClick={onClose} disabled={isLoading}>
              취소
            </Button>
            <Button
              onClick={handlePayment}
              disabled={isLoading || !!error || !paymentWidget}
            >
              결제하기
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}