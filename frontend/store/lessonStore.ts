import { create } from 'zustand';
import { Lesson, LessonProgress, Quiz } from '@/types';

interface LessonState {
  lessons: Lesson[];
  currentLesson: Lesson | null;
  currentQuiz: Quiz | null;
  progress: Record<string, LessonProgress>;
  isLoading: boolean;
  error: string | null;

  // Actions
  setLessons: (lessons: Lesson[]) => void;
  setCurrentLesson: (lesson: Lesson | null) => void;
  setCurrentQuiz: (quiz: Quiz | null) => void;
  setProgress: (progress: Record<string, LessonProgress>) => void;
  updateLessonProgress: (lessonId: string, progress: LessonProgress) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useLessonStore = create<LessonState>((set) => ({
  lessons: [],
  currentLesson: null,
  currentQuiz: null,
  progress: {},
  isLoading: false,
  error: null,

  setLessons: (lessons) =>
    set({
      lessons,
    }),

  setCurrentLesson: (lesson) =>
    set({
      currentLesson: lesson,
    }),

  setCurrentQuiz: (quiz) =>
    set({
      currentQuiz: quiz,
    }),

  setProgress: (progress) =>
    set({
      progress,
    }),

  updateLessonProgress: (lessonId, progress) =>
    set((state) => ({
      progress: {
        ...state.progress,
        [lessonId]: progress,
      },
    })),

  setLoading: (loading) =>
    set({
      isLoading: loading,
    }),

  setError: (error) =>
    set({
      error,
    }),
}));
