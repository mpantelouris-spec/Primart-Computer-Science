// User types
export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

export interface User {
  id: string;
  email: string;
  username: string;
  password_hash: string;
  role: UserRole;
  avatar_url?: string;
  is_active: boolean;
  last_login?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface StudentProfile {
  id: string;
  user_id: string;
  year_group: 3 | 4 | 5 | 6;
  school?: string;
  xp: number;
  level: number;
  streak: number;
  last_activity?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface TeacherProfile {
  id: string;
  user_id: string;
  school?: string;
  specialization?: string;
  verified: boolean;
  created_at: Date;
  updated_at: Date;
}

// Lesson types
export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type LessonTerm = 1 | 2 | 3;

export interface Lesson {
  id: string;
  title: string;
  year_group: 3 | 4 | 5 | 6;
  week: number;
  term: LessonTerm;
  slug: string;
  objectives: string[];
  keywords: string[];
  content_markdown: string;
  video_url?: string;
  difficulty_level: DifficultyLevel;
  time_estimate_minutes: number;
  created_at: Date;
  updated_at: Date;
}

// Quiz types
export interface Quiz {
  id: string;
  lesson_id: string;
  title: string;
  questions: QuizQuestion[];
  created_at: Date;
}

export interface QuizQuestion {
  id: string;
  quiz_id: string;
  question_text: string;
  question_type: 'multiple_choice' | 'short_answer' | 'fill_blank';
  correct_answer: string;
  explanation?: string;
  options?: QuizOption[];
  order_index: number;
  created_at: Date;
}

export interface QuizOption {
  id: string;
  question_id: string;
  option_text: string;
  order_index: number;
}

// Progress types
export interface LessonProgress {
  id: string;
  student_id: string;
  lesson_id: string;
  completed: boolean;
  xp_earned: number;
  completed_at?: Date;
  created_at: Date;
}

export interface QuizSubmission {
  id: string;
  student_id: string;
  quiz_id: string;
  score: number;
  total_points: number;
  submitted_at: Date;
}

// Project types
export interface Project {
  id: string;
  student_id: string;
  title: string;
  description?: string;
  code: string;
  project_type: 'blockly' | 'python' | 'web' | 'html' | 'other';
  language?: string;
  is_public: boolean;
  shared_with_teacher: boolean;
  created_at: Date;
  updated_at: Date;
}

// Class types
export interface Class {
  id: string;
  teacher_id: string;
  name: string;
  year_group: 3 | 4 | 5 | 6;
  description?: string;
  created_at: Date;
  updated_at: Date;
}

export interface ClassEnrollment {
  id: string;
  class_id: string;
  student_id: string;
  enrolled_at: Date;
}

// Badge types
export interface Badge {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon_url: string;
  created_at: Date;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  badge_id: string;
  earned_at: Date;
}

// API Request/Response types
export interface AuthResponse {
  user: User;
  token: string;
  refreshToken: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface ErrorResponse {
  error: string;
  message: string;
  status: number;
}
