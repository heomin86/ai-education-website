'use client'

import { useState } from 'react'
import { Check, Crown, Zap, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/Badge'
import { SUBSCRIPTION_PLANS, type SubscriptionPlan, paymentUtils } from '@/lib/payments'
import { useAuth } from '@/components/auth/auth-context'
import { PaymentModal } from './payment-modal'

interface SubscriptionPlansProps {
  currentPlan?: SubscriptionPlan | 'free'
  showFreeTier?: boolean
  onPlanSelect?: (planId: SubscriptionPlan) => void
}

export function SubscriptionPlans({ 
  currentPlan = 'free', 
  showFreeTier = true,
  onPlanSelect
}: SubscriptionPlansProps) {
  const { user, profile } = useAuth()
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null)
  const [showPaymentModal, setShowPaymentModal] = useState(false)

  const handlePlanSelect = (planId: SubscriptionPlan) => {
    if (!user) {
      // Redirect to sign up
      window.location.href = '/auth/signup'
      return
    }

    if (onPlanSelect) {
      onPlanSelect(planId)
      return
    }

    setSelectedPlan(planId)
    setShowPaymentModal(true)
  }

  const freePlan = {
    id: 'free',
    name: '무료',
    price: 0,
    displayPrice: '무료',
    features: [
      'AI 기초 강의 일부 접근',
      '커뮤니티 참여',
      '기본 학습 자료',
      '학습 진도 추적'
    ],
    popular: false
  }

  const allPlans = showFreeTier 
    ? [freePlan, SUBSCRIPTION_PLANS.premium, SUBSCRIPTION_PLANS.enterprise]
    : [SUBSCRIPTION_PLANS.premium, SUBSCRIPTION_PLANS.enterprise]

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-6">
        {allPlans.map((plan, index) => {
          const isCurrentPlan = currentPlan === plan.id
          const isPremiumPlan = plan.id === 'premium'
          const isEnterprisePlan = plan.id === 'enterprise'
          
          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl border-2 p-8 shadow-lg transition-all hover:shadow-xl ${
                plan.popular || isPremiumPlan
                  ? 'border-primary bg-primary/5'
                  : 'border-muted bg-background'
              }`}
            >
              {/* Popular badge */}
              {(plan.popular || isPremiumPlan) && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground font-semibold px-4 py-1">
                    <Crown className="w-4 h-4 mr-1" />
                    인기
                  </Badge>
                </div>
              )}

              {/* Current plan badge */}
              {isCurrentPlan && (
                <div className="absolute -top-4 right-6">
                  <Badge variant="secondary" className="font-medium">
                    현재 플랜
                  </Badge>
                </div>
              )}

              <div className="text-center">
                {/* Plan icon */}
                <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                  plan.id === 'free' ? 'bg-gray-100' :
                  isPremiumPlan ? 'bg-primary/10' : 'bg-gradient-to-br from-purple-500 to-pink-500'
                }`}>
                  {plan.id === 'free' ? (
                    <div className="text-2xl">🆓</div>
                  ) : isPremiumPlan ? (
                    <Crown className="h-8 w-8 text-primary" />
                  ) : (
                    <Zap className="h-8 w-8 text-white" />
                  )}
                </div>

                {/* Plan name */}
                <h3 className="text-xl font-bold">{plan.name}</h3>

                {/* Price */}
                <div className="mt-4 mb-6">
                  <div className="text-4xl font-bold">
                    {plan.id === 'free' ? (
                      '무료'
                    ) : (
                      <>
                        <span className="text-2xl">₩</span>
                        {(plan.price / 100).toLocaleString()}
                      </>
                    )}
                  </div>
                  {plan.id !== 'free' && (
                    <div className="text-sm text-muted-foreground mt-1">
                      월 구독 요금
                    </div>
                  )}
                </div>

                {/* Features list */}
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <Check className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                        plan.id === 'free' ? 'text-gray-400' :
                        isPremiumPlan ? 'text-primary' : 'text-purple-500'
                      }`} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <div className="space-y-3">
                  {isCurrentPlan ? (
                    <Button variant="secondary" disabled className="w-full">
                      현재 사용 중
                    </Button>
                  ) : plan.id === 'free' ? (
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={() => window.location.href = '/auth/signup'}
                    >
                      무료로 시작하기
                    </Button>
                  ) : (
                    <Button
                      className={`w-full ${
                        isPremiumPlan 
                          ? 'bg-primary hover:bg-primary/90' 
                          : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                      }`}
                      onClick={() => handlePlanSelect(plan.id as SubscriptionPlan)}
                    >
                      {currentPlan === 'free' ? '업그레이드' : '플랜 변경'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                  
                  {plan.id !== 'free' && (
                    <p className="text-xs text-muted-foreground">
                      언제든지 취소 가능 • 즉시 접근
                    </p>
                  )}
                </div>
              </div>

              {/* Enterprise contact */}
              {isEnterprisePlan && (
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-center text-muted-foreground">
                    기업용 맞춤 솔루션이 필요하신가요?{' '}
                    <a href="mailto:enterprise@ai-education.com" className="text-primary hover:underline">
                      문의하기
                    </a>
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* FAQ Section */}
      <div className="mt-16 text-center">
        <h3 className="text-xl font-semibold mb-6">자주 묻는 질문</h3>
        <div className="grid gap-6 md:grid-cols-2 text-left max-w-4xl mx-auto">
          <div className="space-y-2">
            <h4 className="font-medium">언제든지 플랜 변경이 가능한가요?</h4>
            <p className="text-sm text-muted-foreground">
              네, 언제든지 플랜을 업그레이드하거나 다운그레이드할 수 있습니다. 변경은 즉시 적용됩니다.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">환불 정책은 어떻게 되나요?</h4>
            <p className="text-sm text-muted-foreground">
              7일 내 100% 환불 보장을 제공합니다. 만족하지 않으시면 전액 환불해드립니다.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">결제 정보는 안전한가요?</h4>
            <p className="text-sm text-muted-foreground">
              토스페이먼츠를 통해 안전하게 결제되며, 카드 정보는 저장되지 않습니다.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">기업용 플랜 혜택은?</h4>
            <p className="text-sm text-muted-foreground">
              팀 관리, 진도 추적, 맞춤 커리큘럼, 우선 기술 지원 등을 제공합니다.
            </p>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {selectedPlan && (
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => {
            setShowPaymentModal(false)
            setSelectedPlan(null)
          }}
          planId={selectedPlan}
          user={user}
        />
      )}
    </>
  )
}