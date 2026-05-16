import db from '../database/connection';
import logger from '../utils/logger';
import { Lesson, LessonProgress } from '../types';
import { AppError } from '../middleware/errorHandler';

export class LessonService {
  /**
   * Get all lessons with optional filters
   */
  static async getLessons(filters?: {
    yearGroup?: number;
    term?: number;
    week?: number;
    limit?: number;
    offset?: number;
  }): Promise<{ lessons: Lesson[]; total: number }> {
    let query = db('lessons');

    if (filters?.yearGroup) {
      query = query.where('year_group', filters.yearGroup);
    }

    if (filters?.term) {
      query = query.where('term', filters.term);
    }

    if (filters?.week) {
      query = query.where('week', filters.week);
    }

    const total = await query.clone().count('* as count').first();

    const lessons = await query
      .limit(filters?.limit || 100)
      .offset(filters?.offset || 0)
      .orderBy([
        { column: 'year_group', order: 'asc' },
        { column: 'term', order: 'asc' },
        { column: 'week', order: 'asc' },
      ]);

    return {
      lessons,
      total: (total as any)?.count || 0,
    };
  }

  /**
   * Get lesson by ID
   */
  static async getLessonById(lessonId: string): Promise<Lesson> {
    const lesson = await db('lessons')
      .where('id', lessonId)
      .first();

    if (!lesson) {
      throw new AppError(404, 'Lesson not found');
    }

    return lesson;
  }

  /**
   * Get lesson by slug
   */
  static async getLessonBySlug(slug: string): Promise<Lesson> {
    const lesson = await db('lessons')
      .where('slug', slug)
      .first();

    if (!lesson) {
      throw new AppError(404, 'Lesson not found');
    }

    return lesson;
  }

  /**
   * Record lesson completion for a student
   */
  static async markLessonComplete(
    studentId: string,
    lessonId: string,
    xpEarned: number = 50
  ): Promise<LessonProgress> {
    // Check if lesson exists
    const lesson = await this.getLessonById(lessonId);

    // Check if progress already exists
    const existingProgress = await db('lesson_progress')
      .where({ student_id: studentId, lesson_id: lessonId })
      .first();

    if (existingProgress && existingProgress.completed) {
      return existingProgress;
    }

    try {
      const [progress] = await db('lesson_progress')
        .insert({
          id: require('uuid').v4(),
          student_id: studentId,
          lesson_id: lessonId,
          completed: true,
          xp_earned: xpEarned,
          completed_at: new Date(),
          created_at: new Date(),
        })
        .onConflict(['student_id', 'lesson_id'])
        .merge()
        .returning('*');

      logger.info(`Lesson ${lessonId} marked complete for student ${studentId}`);

      return progress;
    } catch (error) {
      logger.error('Error marking lesson complete:', error);
      throw new AppError(500, 'Failed to update lesson progress');
    }
  }

  /**
   * Get student's lesson progress
   */
  static async getStudentProgress(
    studentId: string,
    filters?: {
      yearGroup?: number;
      completed?: boolean;
    }
  ): Promise<LessonProgress[]> {
    let query = db('lesson_progress').where('student_id', studentId);

    if (filters?.completed !== undefined) {
      query = query.where('completed', filters.completed);
    }

    if (filters?.yearGroup) {
      query = query
        .join('lessons', 'lesson_progress.lesson_id', 'lessons.id')
        .where('lessons.year_group', filters.yearGroup)
        .select('lesson_progress.*');
    }

    const progress = await query;

    return progress;
  }

  /**
   * Get lesson progress for specific lesson and student
   */
  static async getLessonProgressForStudent(
    studentId: string,
    lessonId: string
  ): Promise<LessonProgress | null> {
    const progress = await db('lesson_progress')
      .where({
        student_id: studentId,
        lesson_id: lessonId,
      })
      .first();

    return progress || null;
  }

  /**
   * Get student's overall progress summary
   */
  static async getProgressSummary(studentId: string): Promise<{
    totalLessons: number;
    completedLessons: number;
    totalXP: number;
    currentLevel: number;
    completionPercentage: number;
  }> {
    const student = await db('student_profiles')
      .where('user_id', studentId)
      .first();

    if (!student) {
      throw new AppError(404, 'Student profile not found');
    }

    const allProgress = await db('lesson_progress')
      .where('student_id', studentId);

    const completedLessons = allProgress.filter((p) => p.completed).length;
    const totalXP = allProgress.reduce((sum, p) => sum + (p.xp_earned || 0), 0);
    const totalLessons = (
      await db('lessons').count('* as count').first()
    ) as any;

    return {
      totalLessons: totalLessons?.count || 0,
      completedLessons,
      totalXP,
      currentLevel: student.level,
      completionPercentage:
        ((completedLessons / (totalLessons?.count || 1)) * 100) | 0,
    };
  }

  /**
   * Get lessons for a student's year group and term
   */
  static async getStudentCurriculumLessons(
    studentId: string,
    yearGroup?: number
  ): Promise<(Lesson & { progress?: LessonProgress })[]> {
    const student = await db('student_profiles')
      .where('user_id', studentId)
      .first();

    if (!student) {
      throw new AppError(404, 'Student profile not found');
    }

    const targetYear = yearGroup || student.year_group;

    const lessons = await db('lessons')
      .where('year_group', targetYear)
      .orderBy([
        { column: 'term', order: 'asc' },
        { column: 'week', order: 'asc' },
      ]);

    // Add progress info for each lesson
    const lessonsWithProgress = await Promise.all(
      lessons.map(async (lesson) => {
        const progress = await this.getLessonProgressForStudent(
          studentId,
          lesson.id
        );
        return {
          ...lesson,
          progress: progress || undefined,
        };
      })
    );

    return lessonsWithProgress;
  }
}
