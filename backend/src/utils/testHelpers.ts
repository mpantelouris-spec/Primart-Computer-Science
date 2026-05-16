/**
 * Test helper utilities for authentication
 */

import { AuthService } from '../services/authService';
import { UserRole } from '../types/index';
import type { GeneratedTokens } from '../services/authService';

/**
 * Create a test JWT token
 */
export const createTestToken = (
  userId: string = 'test-user-id',
  email: string = 'test@example.com',
  role: UserRole = 'student'
): string => {
  return AuthService.generateAccessToken({
    userId,
    email,
    role,
  });
};

/**
 * Create test tokens (access and refresh)
 */
export const createTestTokens = (
  userId: string = 'test-user-id',
  email: string = 'test@example.com',
  role: UserRole = 'student'
): GeneratedTokens => {
  return AuthService.generateTokens({
    userId,
    email,
    role,
  });
};

/**
 * Mock user data for testing
 */
export const mockUsers = {
  student: {
    id: 'student-001',
    email: 'student@example.com',
    username: 'student_user',
    password_hash: 'hashed_password',
    role: 'student' as UserRole,
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
  teacher: {
    id: 'teacher-001',
    email: 'teacher@example.com',
    username: 'teacher_user',
    password_hash: 'hashed_password',
    role: 'teacher' as UserRole,
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
  parent: {
    id: 'parent-001',
    email: 'parent@example.com',
    username: 'parent_user',
    password_hash: 'hashed_password',
    role: 'parent' as UserRole,
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
  admin: {
    id: 'admin-001',
    email: 'admin@example.com',
    username: 'admin_user',
    password_hash: 'hashed_password',
    role: 'admin' as UserRole,
    is_active: true,
    created_at: new Date(),
    updated_at: new Date(),
  },
};
