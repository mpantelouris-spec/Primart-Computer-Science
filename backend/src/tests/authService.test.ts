import { AuthService } from '../services/authService';
import { AppError } from '../middleware/errorHandler';

describe('AuthService', () => {
  describe('hashPassword', () => {
    it('should hash a password', async () => {
      const password = 'TestPassword123';
      const hash = await AuthService.hashPassword(password);

      expect(hash).not.toBe(password);
      expect(hash.length).toBeGreaterThan(0);
    });
  });

  describe('comparePassword', () => {
    it('should return true for matching passwords', async () => {
      const password = 'TestPassword123';
      const hash = await AuthService.hashPassword(password);

      const matches = await AuthService.comparePassword(password, hash);
      expect(matches).toBe(true);
    });

    it('should return false for non-matching passwords', async () => {
      const password = 'TestPassword123';
      const wrongPassword = 'WrongPassword456';
      const hash = await AuthService.hashPassword(password);

      const matches = await AuthService.comparePassword(wrongPassword, hash);
      expect(matches).toBe(false);
    });
  });

  describe('generateAccessToken', () => {
    it('should generate a valid JWT token', () => {
      const payload = {
        userId: 'test-user-id',
        email: 'test@example.com',
        role: 'student' as const,
      };

      const token = AuthService.generateAccessToken(payload);

      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.').length).toBe(3); // JWT has 3 parts
    });
  });

  describe('generateRefreshToken', () => {
    it('should generate a valid refresh token', () => {
      const payload = {
        userId: 'test-user-id',
        email: 'test@example.com',
        role: 'student' as const,
      };

      const token = AuthService.generateRefreshToken(payload);

      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.').length).toBe(3);
    });
  });

  describe('verifyToken', () => {
    it('should verify a valid access token', () => {
      const payload = {
        userId: 'test-user-id',
        email: 'test@example.com',
        role: 'student' as const,
      };

      const token = AuthService.generateAccessToken(payload);
      const decoded = AuthService.verifyToken(token, false);

      expect(decoded.userId).toBe(payload.userId);
      expect(decoded.email).toBe(payload.email);
      expect(decoded.role).toBe(payload.role);
    });

    it('should throw error for invalid token', () => {
      const invalidToken = 'invalid.token.here';

      expect(() => AuthService.verifyToken(invalidToken, false)).toThrow(AppError);
    });
  });

  describe('generateTokens', () => {
    it('should generate both access and refresh tokens', () => {
      const payload = {
        userId: 'test-user-id',
        email: 'test@example.com',
        role: 'teacher' as const,
      };

      const tokens = AuthService.generateTokens(payload);

      expect(tokens.token).toBeDefined();
      expect(tokens.refreshToken).toBeDefined();
      expect(typeof tokens.token).toBe('string');
      expect(typeof tokens.refreshToken).toBe('string');
    });
  });
});
