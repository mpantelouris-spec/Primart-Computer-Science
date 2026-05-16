/**
 * Authentication-specific types
 */

import { User, UserRole } from './index';

export interface SignupRequest {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  yearGroup?: 3 | 4 | 5 | 6;
  school?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface AuthTokens {
  token: string;
  refreshToken: string;
}

export interface AuthResponse {
  message: string;
  data: {
    user?: Omit<User, 'password_hash'>;
    tokens?: AuthTokens;
    profile?: any;
  };
}

export interface TokenPayload {
  userId: string;
  email: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}
