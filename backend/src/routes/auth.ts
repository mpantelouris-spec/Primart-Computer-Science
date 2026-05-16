import express, { Router } from 'express';
import { AuthController } from '../controllers/authController';
import {
  authenticate,
  authorize,
} from '../middleware/auth';
import {
  loginRateLimiter,
  signupRateLimiter,
  passwordResetRateLimiter,
} from '../middleware/rateLimiter';

const router: Router = express.Router();

/**
 * Public Routes (no authentication required)
 */

// POST /api/auth/signup - Register new user
router.post('/signup', signupRateLimiter, AuthController.signup);

// POST /api/auth/login - Authenticate user and return tokens
router.post('/login', loginRateLimiter, AuthController.login);

// POST /api/auth/refresh - Refresh JWT access token
router.post('/refresh', AuthController.refresh);

/**
 * Protected Routes (authentication required)
 */

// POST /api/auth/logout - Logout user
router.post('/logout', authenticate, AuthController.logout);

// GET /api/auth/me - Get current user with profile
router.get('/me', authenticate, AuthController.getCurrentUser);

// POST /api/auth/validate - Validate if token is still valid
router.post('/validate', authenticate, AuthController.validate);

// POST /api/auth/change-password - Change user password
router.post('/change-password', authenticate, passwordResetRateLimiter, AuthController.changePassword);

export default router;
