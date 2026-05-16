import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import { authAPI } from '@/lib/api';
import { User } from '@/types';

export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    setUser,
    setLoading,
    setError,
    login,
    logout,
    clearError,
  } = useAuthStore();

  const router = useRouter();

  // Check auth status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        setLoading(true);
        const response = await authAPI.getCurrentUser();
        setUser(response.data.user);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    if (!user && typeof window !== 'undefined') {
      checkAuth();
    }
  }, []);

  const handleSignup = async (
    email: string,
    username: string,
    password: string,
    role: 'student' | 'teacher' | 'parent',
    yearGroup?: number,
    school?: string
  ) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.signup({
        email,
        username,
        password,
        role,
        yearGroup,
        school,
      });

      const { user, token, refreshToken } = response.data;
      login(user, token, refreshToken);

      // Redirect based on role
      if (role === 'student') {
        router.push('/dashboard');
      } else if (role === 'teacher') {
        router.push('/teacher/dashboard');
      } else if (role === 'parent') {
        router.push('/parent/dashboard');
      }

      return { success: true };
    } catch (err: any) {
      const message =
        err.response?.data?.message || 'Signup failed. Please try again.';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await authAPI.login(email, password);
      const { user, token, refreshToken } = response.data;
      login(user, token, refreshToken);

      // Redirect based on role
      if (user.role === 'student') {
        router.push('/dashboard');
      } else if (user.role === 'teacher') {
        router.push('/teacher/dashboard');
      } else if (user.role === 'parent') {
        router.push('/parent/dashboard');
      } else {
        router.push('/admin/dashboard');
      }

      return { success: true };
    } catch (err: any) {
      const message =
        err.response?.data?.message || 'Login failed. Please check your credentials.';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      logout();
      router.push('/');
    }
  };

  const handleChangePassword = async (oldPassword: string, newPassword: string) => {
    try {
      setLoading(true);
      setError(null);
      await authAPI.changePassword(oldPassword, newPassword);
      return { success: true };
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to change password';
      setError(message);
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    clearError,
    signup: handleSignup,
    login: handleLogin,
    logout: handleLogout,
    changePassword: handleChangePassword,
  };
};

export default useAuth;
