import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService';
import { AppError } from './errorHandler';
import logger from '../utils/logger';
import { UserRole } from '../types/index';

/**
 * Extend Express Request to include authentication data
 */
declare global {
  namespace Express {
    interface Request {
      userId?: string;
      userEmail?: string;
      userRole?: UserRole;
    }
  }
}

/**
 * JWT Authentication Middleware
 * Extracts and verifies JWT token from Authorization header
 */
export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new AppError(401, 'Authorization header is missing');
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      throw new AppError(401, 'Invalid authorization header format. Use "Bearer <token>"');
    }

    const token = parts[1];

    const payload = AuthService.verifyToken(token, false);

    // Attach user info to request
    req.userId = payload.userId;
    req.userEmail = payload.email;
    req.userRole = payload.role;

    next();
  } catch (error) {
    if (error instanceof AppError) {
      return res.status(error.statusCode).json({
        error: error.message,
        status: error.statusCode,
      });
    }

    logger.error('Authentication error:', error);
    res.status(500).json({
      error: 'Authentication failed',
      status: 500,
    });
  }
};

/**
 * Optional Authentication Middleware
 * Does not throw error if token is missing, but verifies it if present
 */
export const optionalAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return next();
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return next();
    }

    const token = parts[1];
    const payload = AuthService.verifyToken(token, false);

    req.userId = payload.userId;
    req.userEmail = payload.email;
    req.userRole = payload.role;

    next();
  } catch (error) {
    // If token is invalid but optional, just continue
    next();
  }
};

/**
 * Role-Based Access Control Middleware
 * Requires user to have one of the specified roles
 */
export const authorize = (...roles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.userId) {
      return res.status(401).json({
        error: 'User not authenticated',
        status: 401,
      });
    }

    if (!req.userRole || !roles.includes(req.userRole)) {
      logger.warn(
        `Unauthorized access attempt - User: ${req.userId}, Role: ${req.userRole}, Required: ${roles.join(', ')}`
      );
      return res.status(403).json({
        error: 'You do not have permission to access this resource',
        status: 403,
      });
    }

    next();
  };
};

/**
 * Admin-only Access Middleware
 */
export const requireAdmin = (req: Request, res: Response, next: NextFunction) => {
  return authorize('admin')(req, res, next);
};

/**
 * Teacher Access Middleware
 */
export const requireTeacher = (req: Request, res: Response, next: NextFunction) => {
  return authorize('teacher', 'admin')(req, res, next);
};

/**
 * Student Access Middleware
 */
export const requireStudent = (req: Request, res: Response, next: NextFunction) => {
  return authorize('student')(req, res, next);
};

/**
 * Parent Access Middleware
 */
export const requireParent = (req: Request, res: Response, next: NextFunction) => {
  return authorize('parent', 'admin')(req, res, next);
};
