import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Define protected routes
const protectedRoutes = [
  '/dashboard',
  '/courses',
  '/profile',
  '/settings',
  '/payments',
  '/subscription'
]

// Define auth routes (redirect authenticated users)
const authRoutes = [
  '/auth/signin',
  '/auth/signup',
  '/auth/reset-password'
]

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  const pathname = request.nextUrl.pathname

  // Create a Supabase client configured to use cookies
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value,
            ...options,
          })
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          })
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          })
          response.cookies.set({
            name,
            value: '',
            ...options,
          })
        },
      },
    }
  )

  // Get the session
  const { data: { session } } = await supabase.auth.getSession()

  // Check if current route is protected
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  )

  // Check if current route is an auth route
  const isAuthRoute = authRoutes.some(route => 
    pathname.startsWith(route)
  )

  // Handle protected routes
  if (isProtectedRoute) {
    if (!session) {
      // Redirect to sign in with return URL
      const redirectUrl = new URL('/auth/signin', request.url)
      redirectUrl.searchParams.set('returnUrl', pathname)
      return NextResponse.redirect(redirectUrl)
    }

    // Check subscription tier for premium routes
    if (pathname.startsWith('/courses/premium') || pathname.startsWith('/courses/enterprise')) {
      // Get user profile to check subscription tier
      const { data: profile } = await supabase
        .from('profiles')
        .select('subscription_tier')
        .eq('id', session.user.id)
        .single()

      if (!profile) {
        // Profile doesn't exist, redirect to complete setup
        return NextResponse.redirect(new URL('/profile/setup', request.url))
      }

      // Check access permissions
      if (pathname.startsWith('/courses/premium') && profile.subscription_tier === 'free') {
        return NextResponse.redirect(new URL('/subscription', request.url))
      }

      if (pathname.startsWith('/courses/enterprise') && 
          !['premium', 'enterprise'].includes(profile.subscription_tier)) {
        return NextResponse.redirect(new URL('/subscription', request.url))
      }
    }
  }

  // Handle auth routes (redirect authenticated users)
  if (isAuthRoute && session) {
    // Check if there's a return URL
    const returnUrl = request.nextUrl.searchParams.get('returnUrl')
    const redirectUrl = returnUrl && returnUrl.startsWith('/') 
      ? new URL(returnUrl, request.url)
      : new URL('/dashboard', request.url)
    
    return NextResponse.redirect(redirectUrl)
  }

  return response
}

// Configure which routes to run middleware on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api/auth (auth API routes)
     */
    '/((?!_next/static|_next/image|favicon.ico|public/|api/auth/).*)',
  ],
}