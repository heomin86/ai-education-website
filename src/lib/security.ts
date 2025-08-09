import { rateLimit } from '@/lib/rate-limit'
import { createHash } from 'crypto'

// Rate limiting configurations
export const authRateLimit = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500, // 500 unique IPs per minute
})

export const paymentRateLimit = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 100, // 100 unique users per minute
})

// Security utilities
export const security = {
  // Hash sensitive data
  hashData: (data: string, salt?: string): string => {
    const hash = createHash('sha256')
    hash.update(data + (salt || process.env.HASH_SALT || 'default-salt'))
    return hash.digest('hex')
  },

  // Validate email format
  isValidEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  },

  // Validate password strength
  isStrongPassword: (password: string): {
    isValid: boolean
    errors: string[]
  } => {
    const errors: string[] = []
    
    if (password.length < 8) {
      errors.push('비밀번호는 8자 이상이어야 합니다')
    }
    
    if (!/[a-z]/.test(password)) {
      errors.push('소문자를 포함해야 합니다')
    }
    
    if (!/[A-Z]/.test(password)) {
      errors.push('대문자를 포함해야 합니다')
    }
    
    if (!/[0-9]/.test(password)) {
      errors.push('숫자를 포함해야 합니다')
    }
    
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      errors.push('특수문자를 포함해야 합니다')
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  },

  // Sanitize input to prevent XSS
  sanitizeInput: (input: string): string => {
    return input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;')
  },

  // Generate secure random token
  generateSecureToken: (length: number = 32): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  },

  // Validate URL to prevent open redirects
  isValidRedirectUrl: (url: string): boolean => {
    try {
      const parsedUrl = new URL(url)
      const allowedDomains = [
        process.env.NEXT_PUBLIC_APP_URL,
        'http://localhost:3000',
        'https://localhost:3000'
      ].filter(Boolean)
      
      return allowedDomains.some(domain => 
        parsedUrl.origin === domain || url.startsWith('/')
      )
    } catch {
      return false
    }
  },

  // Validate file upload
  validateFileUpload: (file: File, options: {
    maxSize?: number
    allowedTypes?: string[]
  } = {}): {
    isValid: boolean
    error?: string
  } => {
    const { maxSize = 5 * 1024 * 1024, allowedTypes = ['image/jpeg', 'image/png', 'image/webp'] } = options

    if (file.size > maxSize) {
      return {
        isValid: false,
        error: `파일 크기는 ${maxSize / (1024 * 1024)}MB를 초과할 수 없습니다`
      }
    }

    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: `허용되지 않는 파일 형식입니다. 허용 형식: ${allowedTypes.join(', ')}`
      }
    }

    return { isValid: true }
  }
}

// Security headers for API routes
export const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "connect-src 'self' https://api.tosspayments.com https://*.supabase.co"
  ].join('; ')
}

// Audit logging
export interface AuditLog {
  userId?: string
  action: string
  resource: string
  ip?: string
  userAgent?: string
  timestamp: Date
  metadata?: Record<string, any>
}

export const auditLogger = {
  // Log security events
  logSecurityEvent: async (event: AuditLog) => {
    // In production, send to logging service
    console.log('Security Audit:', {
      ...event,
      timestamp: event.timestamp.toISOString()
    })
    
    // You could store in database or send to external service
    // Example: Send to your logging service
    // await loggerService.log(event)
  },

  // Log authentication events
  logAuthEvent: async (userId: string, action: 'login' | 'logout' | 'signup' | 'password_reset', ip?: string) => {
    await auditLogger.logSecurityEvent({
      userId,
      action,
      resource: 'auth',
      ip,
      timestamp: new Date()
    })
  },

  // Log payment events
  logPaymentEvent: async (userId: string, action: string, paymentAmount?: number, ip?: string) => {
    await auditLogger.logSecurityEvent({
      userId,
      action,
      resource: 'payment',
      ip,
      timestamp: new Date(),
      metadata: paymentAmount ? { amount: paymentAmount } : undefined
    })
  }
}

// Input validation schemas (can be used with zod or similar)
export const validationSchemas = {
  // User input validation
  userEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  userName: /^[a-zA-Z가-힣\s]{2,50}$/,
  phoneNumber: /^[0-9]{10,11}$/,
  
  // Payment validation
  paymentAmount: (amount: number) => amount > 0 && amount <= 1000000, // Max 1M won
  orderId: /^[a-zA-Z0-9_-]{10,50}$/,
  
  // General validation
  uuid: /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
  slug: /^[a-z0-9]+(?:-[a-z0-9]+)*$/
}