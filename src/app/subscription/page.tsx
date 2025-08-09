'use client'

import { SubscriptionPlans } from '@/components/payments/subscription-plans'
import { useAuth } from '@/components/auth/auth-context'

export default function SubscriptionPage() {
  const { user, profile } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-16">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-6">
            AI 교육의 새로운 차원을 경험하세요
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            전문가급 AI 교육 과정과 실무 프로젝트로 여러분의 커리어를 한 단계 끌어올리세요
          </p>
          
          {user && profile && (
            <div className="mt-6 inline-flex items-center px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-sm text-primary font-medium">
                현재 {profile.subscription_tier === 'free' ? '무료' : 
                       profile.subscription_tier === 'premium' ? '프리미엄' : '엔터프라이즈'} 플랜을 이용 중입니다
              </span>
            </div>
          )}
        </div>

        {/* Subscription Plans */}
        <SubscriptionPlans 
          currentPlan={profile?.subscription_tier || 'free'} 
          showFreeTier={true}
        />

        {/* Features Comparison */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">기능 비교표</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-sm border">
              <thead>
                <tr className="border-b border-muted">
                  <th className="p-6 text-left font-semibold">기능</th>
                  <th className="p-6 text-center font-semibold text-muted-foreground">무료</th>
                  <th className="p-6 text-center font-semibold text-primary">프리미엄</th>
                  <th className="p-6 text-center font-semibold text-purple-600">엔터프라이즈</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-muted/50">
                  <td className="p-6 font-medium">AI 기초 강의</td>
                  <td className="p-6 text-center">일부</td>
                  <td className="p-6 text-center text-green-600">✓ 전체</td>
                  <td className="p-6 text-center text-green-600">✓ 전체</td>
                </tr>
                <tr className="border-b border-muted/50">
                  <td className="p-6 font-medium">실습 프로젝트</td>
                  <td className="p-6 text-center">제한적</td>
                  <td className="p-6 text-center text-green-600">✓ 무제한</td>
                  <td className="p-6 text-center text-green-600">✓ 무제한</td>
                </tr>
                <tr className="border-b border-muted/50">
                  <td className="p-6 font-medium">1:1 멘토링</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center text-green-600">✓ 월 2회</td>
                  <td className="p-6 text-center text-green-600">✓ 무제한</td>
                </tr>
                <tr className="border-b border-muted/50">
                  <td className="p-6 font-medium">수료증</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center text-green-600">✓</td>
                  <td className="p-6 text-center text-green-600">✓</td>
                </tr>
                <tr className="border-b border-muted/50">
                  <td className="p-6 font-medium">고급 AI 과정</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center text-green-600">✓</td>
                </tr>
                <tr className="border-b border-muted/50">
                  <td className="p-6 font-medium">팀 대시보드</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center text-green-600">✓</td>
                </tr>
                <tr>
                  <td className="p-6 font-medium">우선 기술 지원</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center">-</td>
                  <td className="p-6 text-center text-green-600">✓ 24/7</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">수강생 후기</h2>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="font-semibold text-primary">김</span>
                </div>
                <div>
                  <p className="font-medium">김개발</p>
                  <p className="text-sm text-muted-foreground">프론트엔드 개발자</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                &ldquo;AI 기초부터 실무 활용까지 체계적으로 배울 수 있어서 좋았어요. 특히 실습 프로젝트가 실무에 바로 적용할 수 있어서 만족합니다.&rdquo;
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                  <span className="font-semibold text-green-600">박</span>
                </div>
                <div>
                  <p className="font-medium">박데이터</p>
                  <p className="text-sm text-muted-foreground">데이터 사이언티스트</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                &ldquo;엔터프라이즈 플랜의 고급 과정들이 정말 도움이 되었습니다. 1:1 멘토링을 통해 실무 노하우를 배울 수 있었어요.&rdquo;
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                  <span className="font-semibold text-purple-600">이</span>
                </div>
                <div>
                  <p className="font-medium">이스타트업</p>
                  <p className="text-sm text-muted-foreground">스타트업 CTO</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                &ldquo;팀 전체가 AI 역량을 키울 수 있도록 도와주는 엔터프라이즈 플랜이 정말 좋습니다. 팀 대시보드로 진도 관리도 쉬워요.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-20 text-center bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">아직 궁금한 점이 있으신가요?</h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            전문 상담팀이 여러분의 학습 목표에 맞는 최적의 플랜을 추천해드립니다
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="mailto:support@ai-education.com"
              className="inline-flex items-center px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-50 transition-colors"
            >
              이메일 문의
            </a>
            <a 
              href="tel:+821234567890"
              className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary transition-colors"
            >
              전화 문의: 02-1234-5678
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}