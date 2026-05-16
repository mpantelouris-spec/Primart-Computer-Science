/**
 * Validation utility functions for user inputs
 */

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const validateUsername = (username: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (username.length < 3) {
    errors.push('Username must be at least 3 characters long');
  }

  if (username.length > 20) {
    errors.push('Username must be at most 20 characters long');
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
    errors.push('Username can only contain alphanumeric characters, hyphens, and underscores');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const validateYearGroup = (yearGroup: any): yearGroup is 3 | 4 | 5 | 6 => {
  return [3, 4, 5, 6].includes(yearGroup);
};

export const validateRole = (role: any): role is 'student' | 'teacher' | 'parent' | 'admin' => {
  return ['student', 'teacher', 'parent', 'admin'].includes(role);
};
