interface RateLimitConfig {
  interval: number // Time window in milliseconds
  uniqueTokenPerInterval: number // Max requests per interval
}

interface RateLimitResult {
  success: boolean
  limit: number
  remaining: number
  reset: Date
}

// In-memory store for rate limiting (use Redis in production)
const tokenStorage = new Map<string, { count: number; reset: Date }>()

export function rateLimit(config: RateLimitConfig) {
  return {
    check: (identifier: string): RateLimitResult => {
      const now = new Date()
      const windowStart = new Date(now.getTime() - config.interval)
      
      // Clean up expired entries
      for (const [key, value] of tokenStorage.entries()) {
        if (value.reset < now) {
          tokenStorage.delete(key)
        }
      }
      
      // Get or create entry for this identifier
      let entry = tokenStorage.get(identifier)
      
      if (!entry || entry.reset < now) {
        // Create new entry for this time window
        entry = {
          count: 1,
          reset: new Date(now.getTime() + config.interval)
        }
      } else {
        // Increment existing entry
        entry.count++
      }
      
      tokenStorage.set(identifier, entry)
      
      const success = entry.count <= config.uniqueTokenPerInterval
      const remaining = Math.max(0, config.uniqueTokenPerInterval - entry.count)
      
      return {
        success,
        limit: config.uniqueTokenPerInterval,
        remaining,
        reset: entry.reset
      }
    }
  }
}

// Predefined rate limiters
export const rateLimiters = {
  // Authentication - stricter limits
  auth: rateLimit({
    interval: 15 * 60 * 1000, // 15 minutes
    uniqueTokenPerInterval: 5 // 5 attempts per 15 minutes
  }),
  
  // API calls - moderate limits  
  api: rateLimit({
    interval: 60 * 1000, // 1 minute
    uniqueTokenPerInterval: 60 // 60 requests per minute
  }),
  
  // Payments - very strict limits
  payment: rateLimit({
    interval: 60 * 1000, // 1 minute
    uniqueTokenPerInterval: 3 // 3 payment attempts per minute
  }),
  
  // General - lenient limits
  general: rateLimit({
    interval: 60 * 1000, // 1 minute
    uniqueTokenPerInterval: 100 // 100 requests per minute
  })
}

// Utility function to get client identifier
export function getClientIdentifier(request: Request): string {
  // Try to get real IP from headers (for production with reverse proxy)
  const forwardedFor = request.headers.get('x-forwarded-for')
  const realIp = request.headers.get('x-real-ip')
  const ip = forwardedFor?.split(',')[0] || realIp || 'unknown'
  
  // In production, you might also include user ID for authenticated requests
  // const userId = getUserIdFromRequest(request)
  // return userId ? `user:${userId}` : `ip:${ip}`
  
  return `ip:${ip}`
}

// Middleware helper for Next.js API routes
export function withRateLimit(
  handler: (req: Request, res: Response) => Promise<Response>,
  limiter: ReturnType<typeof rateLimit>
) {
  return async (req: Request): Promise<Response> => {
    const identifier = getClientIdentifier(req)
    const result = limiter.check(identifier)
    
    if (!result.success) {
      return new Response(
        JSON.stringify({
          error: 'Rate limit exceeded',
          limit: result.limit,
          remaining: result.remaining,
          reset: result.reset.toISOString()
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'X-RateLimit-Limit': result.limit.toString(),
            'X-RateLimit-Remaining': result.remaining.toString(),
            'X-RateLimit-Reset': result.reset.toISOString(),
          }
        }
      )
    }
    
    const response = await handler(req, {} as Response)
    
    // Add rate limit headers to successful responses
    response.headers.set('X-RateLimit-Limit', result.limit.toString())
    response.headers.set('X-RateLimit-Remaining', result.remaining.toString())
    response.headers.set('X-RateLimit-Reset', result.reset.toISOString())
    
    return response
  }
}