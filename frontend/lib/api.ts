import axios, { AxiosError, AxiosInstance } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Store for tokens
let accessToken: string | null = null;
let refreshToken: string | null = null;

// Set token from localStorage on initialization
if (typeof window !== 'undefined') {
  const stored = localStorage.getItem('auth_tokens');
  if (stored) {
    try {
      const tokens = JSON.parse(stored);
      accessToken = tokens.accessToken;
      refreshToken = tokens.refreshToken;
    } catch (e) {
      console.error('Failed to parse stored tokens');
    }
  }
}

// Request interceptor - add token to headers
apiClient.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Response interceptor - handle 401 and refresh token
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as any;

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        if (refreshToken) {
          const response = await axios.post(`${API_URL}/api/auth/refresh`, {
            refreshToken,
          });

          const newAccessToken = response.data.token;
          const newRefreshToken = response.data.refreshToken;

          // Update stored tokens
          accessToken = newAccessToken;
          refreshToken = newRefreshToken;
          localStorage.setItem(
            'auth_tokens',
            JSON.stringify({
              accessToken: newAccessToken,
              refreshToken: newRefreshToken,
            })
          );

          // Retry original request
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, clear tokens and redirect to login
        clearAuth();
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Helper functions
export const setAuth = (token: string, refresh: string) => {
  accessToken = token;
  refreshToken = refresh;
  localStorage.setItem(
    'auth_tokens',
    JSON.stringify({
      accessToken: token,
      refreshToken: refresh,
    })
  );
};

export const clearAuth = () => {
  accessToken = null;
  refreshToken = null;
  localStorage.removeItem('auth_tokens');
};

export const getAccessToken = () => accessToken;

// Auth API endpoints
export const authAPI = {
  signup: (data: {
    email: string;
    username: string;
    password: string;
    role: 'student' | 'teacher' | 'parent';
    yearGroup?: number;
    school?: string;
  }) => apiClient.post('/auth/signup', data),

  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),

  refresh: (refreshToken: string) =>
    apiClient.post('/auth/refresh', { refreshToken }),

  logout: () => apiClient.post('/auth/logout'),

  getCurrentUser: () => apiClient.get('/auth/me'),

  validate: () => apiClient.post('/auth/validate'),

  changePassword: (oldPassword: string, newPassword: string) =>
    apiClient.post('/auth/change-password', { oldPassword, newPassword }),
};

// Lessons API endpoints
export const lessonsAPI = {
  getAll: (filters?: { yearGroup?: number; term?: number; week?: number }) =>
    apiClient.get('/lessons', { params: filters }),

  getById: (id: string) => apiClient.get(`/lessons/${id}`),

  getQuiz: (lessonId: string) => apiClient.get(`/lessons/${lessonId}/quiz`),

  markComplete: (lessonId: string) =>
    apiClient.post(`/lessons/${lessonId}/progress`, { completed: true }),

  getProgress: (studentId: string) =>
    apiClient.get(`/users/${studentId}/progress`),
};

// Projects API endpoints
export const projectsAPI = {
  getAll: () => apiClient.get('/projects'),

  getById: (id: string) => apiClient.get(`/projects/${id}`),

  create: (data: {
    title: string;
    projectType: string;
    code: string;
    description?: string;
  }) => apiClient.post('/projects', data),

  update: (id: string, data: any) => apiClient.put(`/projects/${id}`, data),

  delete: (id: string) => apiClient.delete(`/projects/${id}`),

  saveVersion: (id: string, code: string) =>
    apiClient.post(`/projects/${id}/version`, { code }),

  share: (id: string, teacherId: string) =>
    apiClient.post(`/projects/${id}/share`, { teacherId }),
};

// Quizzes API endpoints
export const quizzesAPI = {
  submit: (quizId: string, answers: Record<string, string>) =>
    apiClient.post(`/quizzes/${quizId}/submit`, { answers }),

  getResults: (quizId: string) => apiClient.get(`/quizzes/${quizId}/results`),
};

// Progress API endpoints
export const progressAPI = {
  getXP: () => apiClient.get('/progress/xp'),

  getAchievements: () => apiClient.get('/progress/achievements'),

  getStreaks: () => apiClient.get('/progress/streaks'),

  getLessonProgress: () => apiClient.get('/progress/lessons'),
};

// Users API endpoints
export const usersAPI = {
  getProfile: (userId: string) => apiClient.get(`/users/${userId}`),

  updateProfile: (userId: string, data: any) =>
    apiClient.put(`/users/${userId}`, data),

  getLeaderboard: (filters?: { classId?: string; limit?: number }) =>
    apiClient.get('/users/leaderboard', { params: filters }),
};

// Classes API endpoints (for teachers)
export const classesAPI = {
  getAll: () => apiClient.get('/classes'),

  create: (data: { name: string; yearGroup: number; description?: string }) =>
    apiClient.post('/classes', data),

  getById: (id: string) => apiClient.get(`/classes/${id}`),

  addStudent: (classId: string, studentId: string) =>
    apiClient.post(`/classes/${classId}/students`, { studentId }),

  removeStudent: (classId: string, studentId: string) =>
    apiClient.delete(`/classes/${classId}/students/${studentId}`),

  assignLesson: (classId: string, lessonId: string) =>
    apiClient.post(`/classes/${classId}/assignments`, { lessonId }),

  getProgress: (classId: string) =>
    apiClient.get(`/classes/${classId}/progress`),
};

export default apiClient;
