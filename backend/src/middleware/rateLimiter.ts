import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';

/**
 * In-memory store for rate limiting
 * In production, use Redis for distributed rate limiting
 */
interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

const store: RateLimitStore = {};

/**
 * Create a rate limiter middleware
 * @param maxRequests Maximum number of requests allowed
 * @param windowMs Time window in milliseconds
 * @param keyGenerator Function to generate unique key for the request
 */
export const createRateLimiter = (
  maxRequests: number,
  windowMs: number,
  keyGenerator?: (req: Request) => string
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const key = keyGenerator ? keyGenerator(req) : req.ip || 'unknown';

    const now = Date.now();
    const record = store[key];

    if (!record || now > record.resetTime) {
      // Reset the counter
      store[key] = {
        count: 1,
        resetTime: now + windowMs,
      };
      return next();
    }

    record.count++;

    // Set rate limit headers
    res.set('X-RateLimit-Limit', maxRequests.toString());
    res.set('X-RateLimit-Remaining', Math.max(0, maxRequests - record.count).toString());
    res.set('X-RateLimit-Reset', record.resetTime.toString());

    if (record.count > maxRequests) {
      logger.warn(`Rate limit exceeded for key: ${key}`);
      return res.status(429).json({
        error: 'Too many requests',
        message: `Rate limit exceeded. Max ${maxRequests} requests per ${Math.round(windowMs / 1000)}s`,
        status: 429,
      });
    }

    next();
  };
};

/**
 * Login rate limiter: 5 attempts per 15 minutes per IP
 */
export const loginRateLimiter = createRateLimiter(5, 15 * 60 * 1000, (req: Request) => {
  return `login:${req.ip}`;
});

/**
 * Signup rate limiter: 3 attempts per 30 minutes per IP
 */
export const signupRateLimiter = createRateLimiter(3, 30 * 60 * 1000, (req: Request) => {
  return `signup:${req.ip}`;
});

/**
 * Password reset rate limiter: 3 attempts per 1 hour per IP
 */
export const passwordResetRateLimiter = createRateLimiter(3, 60 * 60 * 1000, (req: Request) => {
  return `password-reset:${req.ip}`;
});

/**
 * General API rate limiter: 100 requests per minute per IP
 */
export const generalRateLimiter = createRateLimiter(100, 60 * 1000, (req: Request) => {
  return `api:${req.ip}`;
});

/**
 * Cleanup old entries from store (should be called periodically)
 */
export const cleanupRateLimitStore = () => {
  const now = Date.now();
  let cleaned = 0;

  for (const key in store) {
    if (store[key].resetTime < now) {
      delete store[key];
      cleaned++;
    }
  }

  if (cleaned > 0) {
    logger.debug(`Cleaned up ${cleaned} rate limit entries`);
  }
};

// Clean up rate limit store every 5 minutes
setInterval(cleanupRateLimitStore, 5 * 60 * 1000);
