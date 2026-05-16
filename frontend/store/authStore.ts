import { create } from 'zustand';
import { User, StudentProfile, TeacherProfile } from '@/types';
import { clearAuth, setAuth } from '@/lib/api';

interface AuthState {
  user: User | null;
  studentProfile: StudentProfile | null;
  teacherProfile: TeacherProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Actions
  setUser: (user: User | null) => void;
  setStudentProfile: (profile: StudentProfile | null) => void;
  setTeacherProfile: (profile: TeacherProfile | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  login: (user: User, token: string, refreshToken: string) => void;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  studentProfile: null,
  teacherProfile: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
    }),

  setStudentProfile: (profile) =>
    set({
      studentProfile: profile,
    }),

  setTeacherProfile: (profile) =>
    set({
      teacherProfile: profile,
    }),

  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),

  setError: (error) =>
    set({
      error,
    }),

  login: (user, token, refreshToken) => {
    setAuth(token, refreshToken);
    set({
      user,
      isAuthenticated: true,
      error: null,
    });
  },

  logout: () => {
    clearAuth();
    set({
      user: null,
      studentProfile: null,
      teacherProfile: null,
      isAuthenticated: false,
      error: null,
    });
  },

  clearError: () =>
    set({
      error: null,
    }),
}));
