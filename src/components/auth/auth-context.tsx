'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { createSupabaseBrowser } from '@/lib/supabase'
import { auth, userProfile, type AuthUser, type AuthSession } from '@/lib/auth'
import type { Session } from '@supabase/supabase-js'

interface UserProfile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  subscription_tier: 'free' | 'premium' | 'enterprise'
  created_at: string
  updated_at: string
}

interface AuthContextType {
  user: AuthUser | null
  profile: UserProfile | null
  session: Session | null
  isLoading: boolean
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const supabase = createSupabaseBrowser()

  // Refresh user profile
  const refreshProfile = async () => {
    if (!user) return

    try {
      const { data, error } = await userProfile.getProfile(user.id)
      if (!error && data) {
        setProfile(data)
      }
    } catch (error) {
      console.error('Error refreshing profile:', error)
    }
  }

  // Sign out function
  const signOut = async () => {
    try {
      await auth.signOut()
      setUser(null)
      setProfile(null)
      setSession(null)
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  // Initialize auth state
  useEffect(() => {
    // Get initial session
    const initializeAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        setSession(session)
        setUser(session?.user as AuthUser || null)
        
        if (session?.user) {
          const { data: profileData } = await userProfile.getProfile(session.user.id)
          setProfile(profileData)
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
      } finally {
        setIsLoading(false)
      }
    }

    initializeAuth()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event: string, session: AuthSession | null) => {
        console.log('Auth state changed:', event)
        setSession(session)
        setUser(session?.user as AuthUser || null)

        if (session?.user) {
          // Fetch or create user profile
          const { data: profileData, error } = await userProfile.getProfile(session.user.id)
          
          if (error && error.code === 'PGRST116') {
            // Profile doesn't exist, create it
            const { data: newProfile } = await userProfile.createProfile(session.user.id, {
              email: session.user.email!,
              full_name: session.user.user_metadata?.full_name || undefined,
              avatar_url: session.user.user_metadata?.avatar_url || undefined,
            })
            setProfile(newProfile)
          } else if (profileData) {
            setProfile(profileData)
          }
        } else {
          setProfile(null)
        }

        setIsLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [supabase.auth])

  const value: AuthContextType = {
    user,
    profile,
    session,
    isLoading,
    signOut,
    refreshProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Auth utility hooks
export function useRequireAuth() {
  const { user, isLoading } = useAuth()
  
  useEffect(() => {
    if (!isLoading && !user) {
      // Redirect to sign in or show auth modal
      window.location.href = '/auth/signin'
    }
  }, [user, isLoading])

  return { user, isLoading }
}

export function useAuthRedirect() {
  const { user, isLoading } = useAuth()
  
  useEffect(() => {
    if (!isLoading && user) {
      // Redirect authenticated users away from auth pages
      window.location.href = '/dashboard'
    }
  }, [user, isLoading])

  return { user, isLoading }
}