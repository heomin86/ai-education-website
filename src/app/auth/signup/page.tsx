'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AuthForms } from '@/components/auth/auth-forms'
import { useAuthRedirect } from '@/components/auth/auth-context'

export default function SignUpPage() {
  const router = useRouter()
  const [mode, setMode] = useState<'signin' | 'signup' | 'reset'>('signup')
  
  // Redirect authenticated users
  useAuthRedirect()

  const handleSuccess = () => {
    router.push('/dashboard')
  }

  const handleModeChange = (newMode: 'signin' | 'signup' | 'reset') => {
    setMode(newMode)
    // Update URL without navigation
    const path = newMode === 'signin' ? '/auth/signin' : 
                newMode === 'signup' ? '/auth/signup' : 
                '/auth/reset-password'
    window.history.pushState(null, '', path)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="bg-white shadow-xl rounded-2xl border border-gray-100 p-8">
          <AuthForms
            mode={mode}
            onSuccess={handleSuccess}
            onModeChange={handleModeChange}
          />
        </div>
        
        {/* Features showcase for sign up */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            가입하면 무료로 이용할 수 있습니다
          </p>
          <div className="grid grid-cols-1 gap-3 text-xs text-muted-foreground">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>AI 기초 과정 무료 체험</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>실습 프로젝트 접근</span>
            </div>
            <div className="flex items-center justify-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>커뮤니티 참여</span>
            </div>
          </div>
          
          <div className="mt-6 flex justify-center space-x-4 text-xs text-muted-foreground">
            <a href="/terms" className="hover:text-foreground underline">
              이용약관
            </a>
            <a href="/privacy" className="hover:text-foreground underline">
              개인정보처리방침
            </a>
            <a href="/help" className="hover:text-foreground underline">
              도움말
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}