import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService';
import { AppError, asyncHandler } from '../middleware/errorHandler';
import logger from '../utils/logger';
import {
  validateEmail,
  validatePassword,
  validateUsername,
  validateYearGroup,
  validateRole,
} from '../utils/validators';

export class AuthController {
  /**
   * POST /api/auth/signup
   * Register a new user with role-specific profile
   */
  static signup = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { email, username, password, confirmPassword, role, yearGroup, school } = req.body;

    // Validate inputs
    if (!email || !username || !password || !role) {
      throw new AppError(400, 'Email, username, password, and role are required');
    }

    if (!validateEmail(email)) {
      throw new AppError(400, 'Invalid email format');
    }

    const usernameValidation = validateUsername(username);
    if (!usernameValidation.valid) {
      throw new AppError(400, usernameValidation.errors.join(', '));
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.valid) {
      throw new AppError(400, passwordValidation.errors.join(', '));
    }

    if (password !== confirmPassword) {
      throw new AppError(400, 'Passwords do not match');
    }

    if (!validateRole(role)) {
      throw new AppError(400, 'Invalid role. Must be: student, teacher, parent, or admin');
    }

    // Role-specific validation
    if (role === 'student') {
      if (!yearGroup || !validateYearGroup(yearGroup)) {
        throw new AppError(400, 'Year group is required for students and must be 3, 4, 5, or 6');
      }
    }

    const { user, tokens } = await AuthService.signup(email, username, password, role, yearGroup || school);

    // Remove password hash from response
    const { password_hash, ...userWithoutPassword } = user;

    res.status(201).json({
      message: 'User registered successfully',
      data: {
        user: userWithoutPassword,
        tokens,
      },
    });
  });

  /**
   * POST /api/auth/login
   * Authenticate user and return JWT tokens
   */
  static login = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError(400, 'Email and password are required');
    }

    if (!validateEmail(email)) {
      throw new AppError(400, 'Invalid email format');
    }

    const { user, tokens } = await AuthService.login(email, password);

    // Remove password hash from response
    const { password_hash, ...userWithoutPassword } = user;

    logger.info(`Login successful for: ${email}`);

    res.status(200).json({
      message: 'Login successful',
      data: {
        user: userWithoutPassword,
        tokens,
      },
    });
  });

  /**
   * POST /api/auth/refresh
   * Refresh access token using refresh token
   */
  static refresh = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      throw new AppError(400, 'Refresh token is required');
    }

    const tokens = await AuthService.refreshToken(refreshToken);

    logger.info('Token refreshed');

    res.status(200).json({
      message: 'Token refreshed successfully',
      data: {
        tokens,
      },
    });
  });

  /**
   * POST /api/auth/logout
   * Logout user (invalidate session)
   */
  static logout = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    // userId should be attached by auth middleware
    const userId = (req as any).userId;

    if (!userId) {
      throw new AppError(401, 'User not authenticated');
    }

    await AuthService.logout(userId);

    res.status(200).json({
      message: 'Logout successful',
      data: {},
    });
  });

  /**
   * GET /api/auth/me
   * Get current authenticated user with profile data
   */
  static getCurrentUser = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    // userId should be attached by auth middleware
    const userId = (req as any).userId;

    if (!userId) {
      throw new AppError(401, 'User not authenticated');
    }

    const user = await AuthService.getCurrentUser(userId);

    // Remove password hash from response
    const { password_hash, ...userWithoutPassword } = user;

    res.status(200).json({
      message: 'Current user retrieved successfully',
      data: {
        user: userWithoutPassword,
      },
    });
  });

  /**
   * POST /api/auth/change-password
   * Change user password
   */
  static changePassword = asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      const userId = (req as any).userId;
      const { currentPassword, newPassword, confirmPassword } = req.body;

      if (!userId) {
        throw new AppError(401, 'User not authenticated');
      }

      if (!currentPassword || !newPassword) {
        throw new AppError(400, 'Current password and new password are required');
      }

      if (newPassword !== confirmPassword) {
        throw new AppError(400, 'New passwords do not match');
      }

      const passwordValidation = validatePassword(newPassword);
      if (!passwordValidation.valid) {
        throw new AppError(400, passwordValidation.errors.join(', '));
      }

      await AuthService.changePassword(userId, currentPassword, newPassword);

      logger.info(`Password changed for user: ${userId}`);

      res.status(200).json({
        message: 'Password changed successfully',
        data: {},
      });
    }
  );

  /**
   * POST /api/auth/validate
   * Validate if token is still valid
   */
  static validate = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const userId = (req as any).userId;

    if (!userId) {
      throw new AppError(401, 'User not authenticated');
    }

    const user = await AuthService.validateUser(userId);
    const { password_hash, ...userWithoutPassword } = user;

    res.status(200).json({
      message: 'Token is valid',
      data: {
        user: userWithoutPassword,
      },
    });
  });
}
