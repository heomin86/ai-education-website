'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Loader2, Mail, Lock, User, Github } from 'lucide-react'
import { auth, userProfile } from '@/lib/auth'
import { Button } from '@/components/ui/button'

// Form validation schemas
const signInSchema = z.object({
  email: z.string().email('올바른 이메일 주소를 입력해주세요'),
  password: z.string().min(8, '비밀번호는 8자 이상이어야 합니다'),
})

const signUpSchema = z.object({
  email: z.string().email('올바른 이메일 주소를 입력해주세요'),
  password: z.string()
    .min(8, '비밀번호는 8자 이상이어야 합니다')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, '영문 대소문자와 숫자를 포함해야 합니다'),
  confirmPassword: z.string(),
  fullName: z.string().min(2, '이름은 2자 이상 입력해주세요'),
}).refine((data) => data.password === data.confirmPassword, {
  message: '비밀번호가 일치하지 않습니다',
  path: ['confirmPassword'],
})

const resetPasswordSchema = z.object({
  email: z.string().email('올바른 이메일 주소를 입력해주세요'),
})

type SignInFormData = z.infer<typeof signInSchema>
type SignUpFormData = z.infer<typeof signUpSchema>
type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>

interface AuthFormsProps {
  mode: 'signin' | 'signup' | 'reset'
  onSuccess?: () => void
  onModeChange: (mode: 'signin' | 'signup' | 'reset') => void
}

export function AuthForms({ mode, onSuccess, onModeChange }: AuthFormsProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{
    type: 'success' | 'error'
    text: string
  } | null>(null)

  // Sign In Form
  const signInForm = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  // Sign Up Form
  const signUpForm = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      fullName: '',
    },
  })

  // Reset Password Form
  const resetForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email: '',
    },
  })

  // Handle sign in
  const handleSignIn = async (data: SignInFormData) => {
    setIsLoading(true)
    setMessage(null)

    try {
      const { data: authData, error } = await auth.signInWithEmail(data.email, data.password)

      if (error) {
        setMessage({
          type: 'error',
          text: error.message === 'Invalid login credentials' 
            ? '이메일 또는 비밀번호가 올바르지 않습니다'
            : '로그인에 실패했습니다. 다시 시도해주세요.'
        })
        return
      }

      if (authData.user) {
        setMessage({
          type: 'success',
          text: '로그인되었습니다!'
        })
        onSuccess?.()
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: '로그인 중 오류가 발생했습니다'
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Handle sign up
  const handleSignUp = async (data: SignUpFormData) => {
    setIsLoading(true)
    setMessage(null)

    try {
      const { data: authData, error } = await auth.signUp(
        data.email,
        data.password,
        {
          full_name: data.fullName
        }
      )

      if (error) {
        setMessage({
          type: 'error',
          text: error.message === 'User already registered'
            ? '이미 등록된 이메일입니다'
            : '회원가입에 실패했습니다. 다시 시도해주세요.'
        })
        return
      }

      if (authData.user) {
        // Create user profile
        await userProfile.createProfile(authData.user.id, {
          email: data.email,
          full_name: data.fullName,
        })

        setMessage({
          type: 'success',
          text: '회원가입이 완료되었습니다! 이메일을 확인해주세요.'
        })
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: '회원가입 중 오류가 발생했습니다'
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Handle password reset
  const handleResetPassword = async (data: ResetPasswordFormData) => {
    setIsLoading(true)
    setMessage(null)

    try {
      const { error } = await auth.resetPassword(data.email)

      if (error) {
        setMessage({
          type: 'error',
          text: '비밀번호 재설정 이메일 발송에 실패했습니다'
        })
        return
      }

      setMessage({
        type: 'success',
        text: '비밀번호 재설정 링크를 이메일로 발송했습니다'
      })
    } catch (error) {
      setMessage({
        type: 'error',
        text: '비밀번호 재설정 중 오류가 발생했습니다'
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Handle OAuth sign in
  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    setIsLoading(true)
    setMessage(null)

    try {
      const { error } = await auth.signInWithProvider(provider)

      if (error) {
        setMessage({
          type: 'error',
          text: `${provider} 로그인에 실패했습니다`
        })
      }
    } catch (error) {
      setMessage({
        type: 'error',
        text: '소셜 로그인 중 오류가 발생했습니다'
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Render sign in form
  if (mode === 'signin') {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">로그인</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            AI 교육 플랫폼에 오신 것을 환영합니다
          </p>
        </div>

        <form onSubmit={signInForm.handleSubmit(handleSignIn)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">이메일</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                {...signInForm.register('email')}
                type="email"
                className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="이메일을 입력하세요"
                disabled={isLoading}
              />
            </div>
            {signInForm.formState.errors.email && (
              <p className="mt-1 text-sm text-red-600">{signInForm.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">비밀번호</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                {...signInForm.register('password')}
                type={showPassword ? 'text' : 'password'}
                className="w-full pl-10 pr-10 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="비밀번호를 입력하세요"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                disabled={isLoading}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {signInForm.formState.errors.password && (
              <p className="mt-1 text-sm text-red-600">{signInForm.formState.errors.password.message}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="mr-2" />
              <span className="text-sm text-muted-foreground">로그인 유지</span>
            </label>
            <button
              type="button"
              onClick={() => onModeChange('reset')}
              className="text-sm text-primary hover:underline"
              disabled={isLoading}
            >
              비밀번호를 잊으셨나요?
            </button>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                로그인 중...
              </>
            ) : (
              '로그인'
            )}
          </Button>

          {message && (
            <div className={`p-3 rounded-md text-sm ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {message.text}
            </div>
          )}
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-muted" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">또는</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOAuthSignIn('google')}
            disabled={isLoading}
          >
            <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOAuthSignIn('github')}
            disabled={isLoading}
          >
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </Button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          계정이 없으신가요?{' '}
          <button
            onClick={() => onModeChange('signup')}
            className="text-primary hover:underline font-medium"
            disabled={isLoading}
          >
            회원가입
          </button>
        </p>
      </div>
    )
  }

  // Render sign up form
  if (mode === 'signup') {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight">회원가입</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            AI 교육의 새로운 여정을 시작하세요
          </p>
        </div>

        <form onSubmit={signUpForm.handleSubmit(handleSignUp)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">이름</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                {...signUpForm.register('fullName')}
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="이름을 입력하세요"
                disabled={isLoading}
              />
            </div>
            {signUpForm.formState.errors.fullName && (
              <p className="mt-1 text-sm text-red-600">{signUpForm.formState.errors.fullName.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">이메일</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                {...signUpForm.register('email')}
                type="email"
                className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="이메일을 입력하세요"
                disabled={isLoading}
              />
            </div>
            {signUpForm.formState.errors.email && (
              <p className="mt-1 text-sm text-red-600">{signUpForm.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">비밀번호</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                {...signUpForm.register('password')}
                type={showPassword ? 'text' : 'password'}
                className="w-full pl-10 pr-10 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="비밀번호를 입력하세요"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                disabled={isLoading}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {signUpForm.formState.errors.password && (
              <p className="mt-1 text-sm text-red-600">{signUpForm.formState.errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">비밀번호 확인</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                {...signUpForm.register('confirmPassword')}
                type={showPassword ? 'text' : 'password'}
                className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="비밀번호를 다시 입력하세요"
                disabled={isLoading}
              />
            </div>
            {signUpForm.formState.errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-600">{signUpForm.formState.errors.confirmPassword.message}</p>
            )}
          </div>

          <div className="flex items-start">
            <input type="checkbox" className="mr-3 mt-1" required />
            <span className="text-sm text-muted-foreground">
              <a href="/terms" className="text-primary hover:underline">이용약관</a> 및{' '}
              <a href="/privacy" className="text-primary hover:underline">개인정보처리방침</a>에 동의합니다
            </span>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                가입 중...
              </>
            ) : (
              '회원가입'
            )}
          </Button>

          {message && (
            <div className={`p-3 rounded-md text-sm ${
              message.type === 'success' 
                ? 'bg-green-50 text-green-800 border border-green-200' 
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {message.text}
            </div>
          )}
        </form>

        <p className="text-center text-sm text-muted-foreground">
          이미 계정이 있으신가요?{' '}
          <button
            onClick={() => onModeChange('signin')}
            className="text-primary hover:underline font-medium"
            disabled={isLoading}
          >
            로그인
          </button>
        </p>
      </div>
    )
  }

  // Render reset password form
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-tight">비밀번호 재설정</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          등록하신 이메일로 재설정 링크를 발송해드립니다
        </p>
      </div>

      <form onSubmit={resetForm.handleSubmit(handleResetPassword)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">이메일</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              {...resetForm.register('email')}
              type="email"
              className="w-full pl-10 pr-4 py-2 border border-input bg-background rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="이메일을 입력하세요"
              disabled={isLoading}
            />
          </div>
          {resetForm.formState.errors.email && (
            <p className="mt-1 text-sm text-red-600">{resetForm.formState.errors.email.message}</p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              발송 중...
            </>
          ) : (
            '재설정 링크 발송'
          )}
        </Button>

        {message && (
          <div className={`p-3 rounded-md text-sm ${
            message.type === 'success' 
              ? 'bg-green-50 text-green-800 border border-green-200' 
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message.text}
          </div>
        )}
      </form>

      <div className="text-center space-y-2">
        <button
          onClick={() => onModeChange('signin')}
          className="text-sm text-primary hover:underline"
          disabled={isLoading}
        >
          로그인으로 돌아가기
        </button>
        <br />
        <button
          onClick={() => onModeChange('signup')}
          className="text-sm text-muted-foreground hover:text-foreground"
          disabled={isLoading}
        >
          계정이 없으신가요? 회원가입
        </button>
      </div>
    </div>
  )
}