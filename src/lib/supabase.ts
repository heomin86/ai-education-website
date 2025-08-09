import { createClient } from '@supabase/supabase-js'
import { createBrowserClient, createServerClient, type CookieOptions } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

// Check for placeholder values and provide helpful error messages
if (supabaseUrl.includes('your_supabase_project_url') || supabaseUrl === 'https://placeholder.supabase.co') {
  console.warn('⚠️  Supabase URL not configured. Please add your Supabase project URL to .env.local')
}

if (supabaseAnonKey.includes('your_supabase_anon_key') || supabaseAnonKey === 'placeholder-key') {
  console.warn('⚠️  Supabase anonymous key not configured. Please add your Supabase anonymous key to .env.local')
}

// Client-side Supabase instance
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Browser client for client components
export function createSupabaseBrowser() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}

// Server client for server components and API routes
export function createSupabaseServer() {
  // Import cookies dynamically to avoid issues with client-side builds
  const { cookies } = require('next/headers')
  const cookieStore = cookies()
  
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value
      },
      set(name: string, value: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value, ...options })
        } catch (error) {
          // Server component error handling
        }
      },
      remove(name: string, options: CookieOptions) {
        try {
          cookieStore.set({ name, value: '', ...options })
        } catch (error) {
          // Server component error handling
        }
      },
    },
  })
}

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          subscription_tier: 'free' | 'premium' | 'enterprise'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'premium' | 'enterprise'
        }
        Update: {
          full_name?: string | null
          avatar_url?: string | null
          subscription_tier?: 'free' | 'premium' | 'enterprise'
        }
      }
      payments: {
        Row: {
          id: string
          user_id: string
          payment_key: string
          order_id: string
          amount: number
          status: 'pending' | 'completed' | 'failed' | 'cancelled'
          subscription_tier: 'premium' | 'enterprise'
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          payment_key: string
          order_id: string
          amount: number
          subscription_tier: 'premium' | 'enterprise'
          status?: 'pending' | 'completed' | 'failed' | 'cancelled'
        }
        Update: {
          status?: 'pending' | 'completed' | 'failed' | 'cancelled'
        }
      }
    }
  }
}