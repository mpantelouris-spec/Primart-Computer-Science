import db from '../database/connection';
import logger from '../utils/logger';
import { AppError } from '../middleware/errorHandler';

export class AdminService {
  /**
   * Get platform statistics
   */
  static async getPlatformStats(): Promise<{
    totalUsers: number;
    studentCount: number;
    teacherCount: number;
    parentCount: number;
    totalXpGenerated: number;
    avgUserLevel: number;
    totalLessonsCompleted: number;
    totalProjectsCreated: number;
    totalClassesCreated: number;
  }> {
    const totalUsers = await db('users').count('* as count').first();
    const studentCount = await db('users').where('role', 'student').count('* as count').first();
    const teacherCount = await db('users').where('role', 'teacher').count('* as count').first();
    const parentCount = await db('users').where('role', 'parent').count('* as count').first();

    const xpStats = await db('student_profiles').sum('xp as total').first();
    const levelStats = await db('student_profiles').avg('level as avg').first();

    const lessonsCompleted = await db('lesson_progress')
      .where('completed', true)
      .count('* as count')
      .first();

    const projectsCreated = await db('projects').count('* as count').first();
    const classesCreated = await db('classes').count('* as count').first();

    return {
      totalUsers: (totalUsers as any)?.count || 0,
      studentCount: (studentCount as any)?.count || 0,
      teacherCount: (teacherCount as any)?.count || 0,
      parentCount: (parentCount as any)?.count || 0,
      totalXpGenerated: (xpStats as any)?.total || 0,
      avgUserLevel: Math.round((levelStats as any)?.avg || 0),
      totalLessonsCompleted: (lessonsCompleted as any)?.count || 0,
      totalProjectsCreated: (projectsCreated as any)?.count || 0,
      totalClassesCreated: (classesCreated as any)?.count || 0,
    };
  }

  /**
   * Get all users with pagination
   */
  static async getAllUsers(
    limit: number = 20,
    offset: number = 0,
    role?: string
  ): Promise<
    {
      id: string;
      username: string;
      email: string;
      role: string;
      createdAt: Date;
    }[]
  > {
    let query = db('users').orderBy('created_at', 'desc');

    if (role) {
      query = query.where('role', role);
    }

    const users = await query.limit(limit).offset(offset).select('*');

    return users.map((u) => ({
      id: u.id,
      username: u.username,
      email: u.email,
      role: u.role,
      createdAt: u.created_at,
    }));
  }

  /**
   * Get user statistics by role
   */
  static async getUserStats(): Promise<{
    byRole: { role: string; count: number }[];
    recentSignups: number;
    activeToday: number;
  }> {
    const byRole = await db('users')
      .groupBy('role')
      .select('role')
      .count('* as count');

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const recentSignups = await db('users')
      .where('created_at', '>=', today)
      .count('* as count')
      .first();

    const activeToday = await db('lesson_progress')
      .whereRaw('DATE(completed_at) = CURRENT_DATE')
      .distinct('student_id')
      .count('* as count')
      .first();

    return {
      byRole: byRole.map((r) => ({ role: r.role, count: (r as any).count })),
      recentSignups: (recentSignups as any)?.count || 0,
      activeToday: (activeToday as any)?.count || 0,
    };
  }

  /**
   * Get engagement metrics
   */
  static async getEngagementMetrics(): Promise<{
    avgXpPerStudent: number;
    avgLessonsPerStudent: number;
    avgProjectsPerStudent: number;
    completionRate: number;
    averageStreak: number;
  }> {
    const students = await db('users').where('role', 'student').count('* as count').first();
    const studentCount = (students as any)?.count || 1;

    const xpStats = await db('student_profiles').avg('xp as avg').first();
    const streakStats = await db('student_profiles').avg('streak as avg').first();

    const lessonsCompleted = await db('lesson_progress')
      .where('completed', true)
      .count('* as count')
      .first();

    const projectsCount = await db('projects').count('* as count').first();

    const totalLessons = await db('lessons').count('* as count').first();
    const possibleCompletions = (totalLessons as any)?.count * studentCount || 1;

    return {
      avgXpPerStudent: Math.round((xpStats as any)?.avg || 0),
      avgLessonsPerStudent: Math.round(((lessonsCompleted as any)?.count || 0) / studentCount),
      avgProjectsPerStudent: Math.round(((projectsCount as any)?.count || 0) / studentCount),
      completionRate: Math.round((((lessonsCompleted as any)?.count || 0) / possibleCompletions) * 100),
      averageStreak: Math.round((streakStats as any)?.avg || 0),
    };
  }

  /**
   * Get top performing students
   */
  static async getTopStudents(limit: number = 10): Promise<
    {
      id: string;
      username: string;
      xp: number;
      level: number;
      lessonsCompleted: number;
    }[]
  > {
    const students = await db('student_profiles as sp')
      .join('users', 'sp.user_id', 'users.id')
      .orderBy('sp.xp', 'desc')
      .limit(limit)
      .select('users.id', 'users.username', 'sp.xp', 'sp.level');

    const withProgress = await Promise.all(
      students.map(async (student) => {
        const progress = await db('lesson_progress')
          .where({
            student_id: student.id,
            completed: true,
          })
          .count('* as count')
          .first();

        return {
          ...student,
          lessonsCompleted: (progress as any)?.count || 0,
        };
      })
    );

    return withProgress;
  }
}
