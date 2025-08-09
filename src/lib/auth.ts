import { createSupabaseBrowser } from './supabase'
import type { User, Session } from '@supabase/supabase-js'

export interface AuthUser extends Omit<User, 'user_metadata'> {
  user_metadata: {
    full_name?: string
    avatar_url?: string
  } & Record<string, any>
}

export interface AuthSession extends Session {
  user: AuthUser
}

// Auth helper functions
export const auth = {
  // Get current session
  async getSession() {
    const supabase = createSupabaseBrowser()
    const { data: { session }, error } = await supabase.auth.getSession()
    return { session, error }
  },

  // Get current user
  async getUser() {
    const supabase = createSupabaseBrowser()
    const { data: { user }, error } = await supabase.auth.getUser()
    return { user, error }
  },

  // Sign in with email and password
  async signInWithEmail(email: string, password: string) {
    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { data, error }
  },

  // Sign up with email and password
  async signUp(email: string, password: string, userData?: {
    full_name?: string
    avatar_url?: string
  }) {
    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: userData,
        emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`
      }
    })
    return { data, error }
  },

  // Sign out
  async signOut() {
    const supabase = createSupabaseBrowser()
    const { error } = await supabase.auth.signOut()
    return { error }
  },

  // Reset password
  async resetPassword(email: string) {
    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password`
    })
    return { data, error }
  },

  // Update password
  async updatePassword(password: string) {
    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase.auth.updateUser({
      password
    })
    return { data, error }
  },

  // Sign in with OAuth provider
  async signInWithProvider(provider: 'google' | 'github' | 'discord') {
    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/auth/callback`
      }
    })
    return { data, error }
  }
}

// User profile functions
export const userProfile = {
  // Get user profile
  async getProfile(userId: string) {
    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    return { data, error }
  },

  // Update user profile
  async updateProfile(userId: string, updates: {
    full_name?: string
    avatar_url?: string
  }) {
    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single()
    
    return { data, error }
  },

  // Create user profile (usually called after sign up)
  async createProfile(userId: string, profileData: {
    email: string
    full_name?: string
    avatar_url?: string
    subscription_tier?: 'free' | 'premium' | 'enterprise'
  }) {
    const supabase = createSupabaseBrowser()
    const { data, error } = await supabase
      .from('profiles')
      .insert({
        id: userId,
        ...profileData,
        subscription_tier: profileData.subscription_tier || 'free'
      })
      .select()
      .single()
    
    return { data, error }
  }
}

// Auth state management utilities
export const authUtils = {
  // Check if user has premium access
  isUserPremium: (user: AuthUser | null, profile?: any) => {
    if (!user || !profile) return false
    return profile.subscription_tier === 'premium' || profile.subscription_tier === 'enterprise'
  },

  // Check if user has enterprise access
  isUserEnterprise: (user: AuthUser | null, profile?: any) => {
    if (!user || !profile) return false
    return profile.subscription_tier === 'enterprise'
  },

  // Get user display name
  getUserDisplayName: (user: AuthUser | null, profile?: any) => {
    if (!user) return 'Guest'
    return profile?.full_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'User'
  },

  // Get user avatar URL
  getUserAvatarUrl: (user: AuthUser | null, profile?: any) => {
    if (!user) return null
    return profile?.avatar_url || user.user_metadata?.avatar_url || null
  }
}