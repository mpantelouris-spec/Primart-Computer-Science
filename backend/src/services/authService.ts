import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import db from '../database/connection';
import logger from '../utils/logger';
import { User, UserRole, StudentProfile, TeacherProfile } from '../types/index';
import { AppError } from '../middleware/errorHandler';

interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface GeneratedTokens {
  token: string;
  refreshToken: string;
}

export class AuthService {
  /**
   * Hash a password using bcrypt
   */
  static async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  /**
   * Compare password with hash
   */
  static async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  /**
   * Generate JWT access token
   */
  static generateAccessToken(payload: TokenPayload): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is not defined');
    }

    return jwt.sign(payload, secret as string, {
      expiresIn: process.env.JWT_EXPIRATION || '7d',
    } as any);
  }

  /**
   * Generate JWT refresh token
   */
  static generateRefreshToken(payload: TokenPayload): string {
    const secret = process.env.JWT_REFRESH_SECRET;
    if (!secret) {
      throw new Error('JWT_REFRESH_SECRET is not defined');
    }

    return jwt.sign(payload, secret as string, {
      expiresIn: process.env.JWT_REFRESH_EXPIRATION || '30d',
    } as any);
  }

  /**
   * Generate both access and refresh tokens
   */
  static generateTokens(payload: TokenPayload): GeneratedTokens {
    return {
      token: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken(payload),
    };
  }

  /**
   * Verify and decode JWT token
   */
  static verifyToken(token: string, isRefreshToken: boolean = false): TokenPayload {
    const secret = isRefreshToken
      ? process.env.JWT_REFRESH_SECRET
      : process.env.JWT_SECRET;

    if (!secret) {
      throw new Error('JWT secret is not defined');
    }

    try {
      const decoded = jwt.verify(token, secret) as TokenPayload;
      return decoded;
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new AppError(401, 'Token has expired');
      }
      if (error instanceof jwt.JsonWebTokenError) {
        throw new AppError(401, 'Invalid token');
      }
      throw error;
    }
  }

  /**
   * Create a new user with profile (student, teacher, or parent)
   */
  static async signup(
    email: string,
    username: string,
    password: string,
    role: UserRole,
    yearGroupOrSchool?: number | string
  ): Promise<{ user: User; tokens: GeneratedTokens }> {
    // Check if user already exists
    const existingUser = await db('users')
      .where('email', email)
      .orWhere('username', username)
      .first();

    if (existingUser) {
      if (existingUser.email === email) {
        throw new AppError(409, 'Email already registered');
      }
      throw new AppError(409, 'Username already taken');
    }

    const userId = uuidv4();
    const passwordHash = await this.hashPassword(password);

    try {
      // Create user in transaction
      const user = await db.transaction(async (trx) => {
        const [createdUser] = await trx('users')
          .insert({
            id: userId,
            email,
            username,
            password_hash: passwordHash,
            role,
            is_active: true,
            created_at: new Date(),
            updated_at: new Date(),
          })
          .returning('*');

        // Create role-specific profile
        if (role === 'student') {
          if (!yearGroupOrSchool || typeof yearGroupOrSchool !== 'number') {
            throw new AppError(400, 'Year group is required for students');
          }
          await trx('student_profiles').insert({
            id: uuidv4(),
            user_id: userId,
            year_group: yearGroupOrSchool,
            xp: 0,
            level: 1,
            streak: 0,
            created_at: new Date(),
            updated_at: new Date(),
          });
        } else if (role === 'teacher') {
          await trx('teacher_profiles').insert({
            id: uuidv4(),
            user_id: userId,
            school: yearGroupOrSchool || null,
            verified: false,
            created_at: new Date(),
            updated_at: new Date(),
          });
        } else if (role === 'parent') {
          // Parent profile can be created with basic info
          // Assuming parent_profiles table exists with user_id
          try {
            await trx('parent_profiles').insert({
              id: uuidv4(),
              user_id: userId,
              created_at: new Date(),
              updated_at: new Date(),
            });
          } catch (e) {
            // If parent_profiles doesn't exist yet, just continue
            logger.warn('parent_profiles table not found, skipping parent profile creation');
          }
        }

        return createdUser;
      });

      const tokens = this.generateTokens({
        userId: user.id,
        email: user.email,
        role: user.role,
      });

      logger.info(`User registered: ${email} (${role})`);

      return {
        user,
        tokens,
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      logger.error('Signup error:', error);
      throw new AppError(500, 'Failed to create user account');
    }
  }

  /**
   * Authenticate user and return tokens
   */
  static async login(
    email: string,
    password: string
  ): Promise<{ user: User; tokens: GeneratedTokens }> {
    const user = await db('users')
      .where('email', email)
      .first();

    if (!user) {
      throw new AppError(401, 'Invalid email or password');
    }

    if (!user.is_active) {
      throw new AppError(401, 'Account is inactive');
    }

    const isPasswordValid = await this.comparePassword(password, user.password_hash);

    if (!isPasswordValid) {
      throw new AppError(401, 'Invalid email or password');
    }

    // Update last login
    await db('users')
      .where('id', user.id)
      .update({
        last_login: new Date(),
        updated_at: new Date(),
      });

    const tokens = this.generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    logger.info(`User logged in: ${email}`);

    return {
      user,
      tokens,
    };
  }

  /**
   * Refresh access token using refresh token
   */
  static async refreshToken(refreshToken: string): Promise<GeneratedTokens> {
    const payload = this.verifyToken(refreshToken, true);

    // Verify user still exists and is active
    const user = await db('users')
      .where('id', payload.userId)
      .first();

    if (!user || !user.is_active) {
      throw new AppError(401, 'User not found or account is inactive');
    }

    return this.generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
    });
  }

  /**
   * Get current user with role-specific profile data
   */
  static async getCurrentUser(userId: string): Promise<User & { profile?: any }> {
    const user = await db('users')
      .where('id', userId)
      .first();

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    if (!user.is_active) {
      throw new AppError(401, 'Account is inactive');
    }

    // Fetch role-specific profile
    let profile;
    if (user.role === 'student') {
      profile = await db('student_profiles')
        .where('user_id', userId)
        .first();
    } else if (user.role === 'teacher') {
      profile = await db('teacher_profiles')
        .where('user_id', userId)
        .first();
    } else if (user.role === 'parent') {
      try {
        profile = await db('parent_profiles')
          .where('user_id', userId)
          .first();
      } catch (e) {
        // Parent profile table might not exist yet
        profile = null;
      }
    }

    return {
      ...user,
      profile,
    };
  }

  /**
   * Logout user (invalidate session)
   * In a stateless JWT system, we can optionally store tokens in a blacklist
   */
  static async logout(userId: string): Promise<void> {
    logger.info(`User logged out: ${userId}`);
    // In a production system, you might add the token to a blacklist in Redis
    // For now, just log the action
  }

  /**
   * Change user password
   */
  static async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<void> {
    const user = await db('users')
      .where('id', userId)
      .first();

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    const isPasswordValid = await this.comparePassword(currentPassword, user.password_hash);

    if (!isPasswordValid) {
      throw new AppError(401, 'Current password is incorrect');
    }

    const newPasswordHash = await this.hashPassword(newPassword);

    await db('users')
      .where('id', userId)
      .update({
        password_hash: newPasswordHash,
        updated_at: new Date(),
      });

    logger.info(`Password changed for user: ${userId}`);
  }

  /**
   * Validate user exists and is active
   */
  static async validateUser(userId: string): Promise<User> {
    const user = await db('users')
      .where('id', userId)
      .first();

    if (!user) {
      throw new AppError(404, 'User not found');
    }

    if (!user.is_active) {
      throw new AppError(401, 'Account is inactive');
    }

    return user;
  }
}
