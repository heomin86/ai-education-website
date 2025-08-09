'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/components/auth/auth-context'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import { 
  User, 
  BookOpen, 
  Trophy, 
  CreditCard, 
  Settings, 
  LogOut,
  Crown,
  Zap,
  TrendingUp,
  Calendar,
  Clock,
  Target
} from 'lucide-react'
import { paymentDatabase } from '@/lib/payments'

interface DashboardStats {
  coursesCompleted: number
  coursesInProgress: number
  totalLearningHours: number
  certificatesEarned: number
}

export default function DashboardPage() {
  const { user, profile, signOut, isLoading } = useAuth()
  const [stats, setStats] = useState<DashboardStats>({
    coursesCompleted: 0,
    coursesInProgress: 0,
    totalLearningHours: 0,
    certificatesEarned: 0
  })
  const [recentPayments, setRecentPayments] = useState<any[]>([])

  useEffect(() => {
    if (user) {
      loadDashboardData()
    }
  }, [user])

  const loadDashboardData = async () => {
    if (!user) return

    try {
      // Load user payment history
      const { data: payments } = await paymentDatabase.getUserPayments(user.id)
      setRecentPayments(payments?.slice(0, 3) || [])

      // Mock data for now - replace with actual API calls
      setStats({
        coursesCompleted: 3,
        coursesInProgress: 2,
        totalLearningHours: 24,
        certificatesEarned: 1
      })
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    }
  }

  const getSubscriptionBadge = () => {
    const tier = profile?.subscription_tier || 'free'
    
    switch (tier) {
      case 'premium':
        return (
          <Badge className="bg-primary text-primary-foreground">
            <Crown className="w-3 h-3 mr-1" />
            Premium
          </Badge>
        )
      case 'enterprise':
        return (
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            <Zap className="w-3 h-3 mr-1" />
            Enterprise
          </Badge>
        )
      default:
        return (
          <Badge variant="secondary">
            Free
          </Badge>
        )
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user || !profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">접근 권한이 없습니다</h1>
          <p className="text-muted-foreground mb-4">로그인이 필요합니다</p>
          <Button onClick={() => window.location.href = '/auth/signin'}>
            로그인하기
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  안녕하세요, {profile.full_name || user.email?.split('@')[0]}님!
                </h1>
                <div className="flex items-center space-x-2 mt-1">
                  <p className="text-muted-foreground">
                    {user.email}
                  </p>
                  {getSubscriptionBadge()}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                설정
              </Button>
              <Button variant="outline" size="sm" onClick={signOut}>
                <LogOut className="w-4 h-4 mr-2" />
                로그아웃
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Trophy className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.coursesCompleted}</p>
                <p className="text-sm text-muted-foreground">완료한 과정</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.coursesInProgress}</p>
                <p className="text-sm text-muted-foreground">진행 중인 과정</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.totalLearningHours}</p>
                <p className="text-sm text-muted-foreground">학습 시간</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Target className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.certificatesEarned}</p>
                <p className="text-sm text-muted-foreground">수료증</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Courses */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">진행 중인 과정</h2>
                <Button variant="outline" size="sm">
                  전체 보기
                </Button>
              </div>
              
              <div className="space-y-4">
                {/* Mock course data */}
                <div className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-muted/50">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">AI 기초와 머신러닝 입문</h3>
                    <p className="text-sm text-muted-foreground">5강 중 3강 완료</p>
                    <Progress value={60} className="mt-2 h-2" />
                  </div>
                  <Badge variant="secondary">60%</Badge>
                </div>

                <div className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-muted/50">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium">딥러닝과 신경망</h3>
                    <p className="text-sm text-muted-foreground">8강 중 2강 완료</p>
                    <Progress value={25} className="mt-2 h-2" />
                  </div>
                  <Badge variant="secondary">25%</Badge>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-xl font-semibold mb-4">최근 성취</h2>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <Trophy className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium">첫 번째 과정 완료!</p>
                    <p className="text-xs text-muted-foreground">AI 개념 기초 과정을 수료했습니다</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium">7일 연속 학습</p>
                    <p className="text-xs text-muted-foreground">꾸준한 학습 습관을 만들어가고 있어요</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Subscription Info */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold mb-4">구독 정보</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">현재 플랜</span>
                  {getSubscriptionBadge()}
                </div>
                
                {profile.subscription_tier !== 'free' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">다음 결제일</span>
                      <span className="text-sm font-medium">2024.02.15</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">결제 금액</span>
                      <span className="text-sm font-medium">
                        ₩{profile.subscription_tier === 'premium' ? '29,900' : '99,900'}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {profile.subscription_tier === 'free' && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-3">
                    프리미엄으로 업그레이드하고 모든 기능을 이용하세요
                  </p>
                  <Button size="sm" className="w-full">
                    <Crown className="w-4 h-4 mr-2" />
                    업그레이드
                  </Button>
                </div>
              )}
            </div>

            {/* Recent Payments */}
            {recentPayments.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">결제 내역</h3>
                  <Button variant="ghost" size="sm">
                    <CreditCard className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {recentPayments.map((payment, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div>
                        <p className="font-medium capitalize">{payment.subscription_tier}</p>
                        <p className="text-muted-foreground">
                          {new Date(payment.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">₩{(payment.amount / 100).toLocaleString()}</p>
                        <Badge 
                          variant={payment.status === 'completed' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Learning Tips */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border p-6">
              <h3 className="text-lg font-semibold mb-3">학습 팁</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p>매일 15분씩 꾸준히 학습하는 것이 효과적입니다</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p>실습 프로젝트를 통해 이론을 실제로 적용해보세요</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p>커뮤니티에서 다른 학습자들과 소통해보세요</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}