import db from '../database/connection';
import logger from '../utils/logger';
import { AppError } from '../middleware/errorHandler';

export class ParentService {
  /**
   * Get children assigned to a parent
   */
  static async getChildren(parentId: string): Promise<
    {
      id: string;
      username: string;
      email: string;
      xp: number;
      level: number;
      streak: number;
      yearGroup: number;
    }[]
  > {
    const children = await db('parent_profiles as pp')
      .join('student_profiles as sp', 'pp.child_id', 'sp.user_id')
      .join('users', 'sp.user_id', 'users.id')
      .where('pp.parent_id', parentId)
      .select(
        'users.id',
        'users.username',
        'users.email',
        'sp.xp',
        'sp.level',
        'sp.streak',
        'sp.year_group as yearGroup'
      );

    return children;
  }

  /**
   * Get child's progress details
   */
  static async getChildProgress(parentId: string, childId: string): Promise<{
    id: string;
    username: string;
    xp: number;
    level: number;
    streak: number;
    lessonsCompleted: number;
    quizzesCompleted: number;
    projectsCreated: number;
  }> {
    // Verify parent has access to this child
    const relationship = await db('parent_profiles')
      .where({ parent_id: parentId, child_id: childId })
      .first();

    if (!relationship) {
      throw new AppError(403, 'You do not have permission to view this child');
    }

    const student = await db('users as u')
      .join('student_profiles as sp', 'u.id', 'sp.user_id')
      .where('u.id', childId)
      .select('u.id', 'u.username', 'sp.xp', 'sp.level', 'sp.streak')
      .first();

    if (!student) {
      throw new AppError(404, 'Child not found');
    }

    const lessonsCompleted = await db('lesson_progress')
      .where({ student_id: childId, completed: true })
      .count('* as count')
      .first();

    const quizzesCompleted = await db('quiz_submissions')
      .where('student_id', childId)
      .count('* as count')
      .first();

    const projectsCreated = await db('projects')
      .where('student_id', childId)
      .count('* as count')
      .first();

    return {
      id: student.id,
      username: student.username,
      xp: student.xp,
      level: student.level,
      streak: student.streak,
      lessonsCompleted: (lessonsCompleted as any)?.count || 0,
      quizzesCompleted: (quizzesCompleted as any)?.count || 0,
      projectsCreated: (projectsCreated as any)?.count || 0,
    };
  }

  /**
   * Get child's achievements
   */
  static async getChildAchievements(parentId: string, childId: string): Promise<
    {
      id: string;
      name: string;
      description: string;
      iconUrl: string;
    }[]
  > {
    // Verify parent has access
    const relationship = await db('parent_profiles')
      .where({ parent_id: parentId, child_id: childId })
      .first();

    if (!relationship) {
      throw new AppError(403, 'You do not have permission to view this child');
    }

    const achievements = await db('user_achievements as ua')
      .join('badges as b', 'ua.badge_id', 'b.id')
      .where('ua.user_id', childId)
      .select('b.id', 'b.name', 'b.description', 'b.icon_url as iconUrl');

    return achievements;
  }

  /**
   * Get child's recent lessons
   */
  static async getChildRecentLessons(parentId: string, childId: string): Promise<
    {
      id: string;
      title: string;
      completedAt: Date | null;
    }[]
  > {
    // Verify parent has access
    const relationship = await db('parent_profiles')
      .where({ parent_id: parentId, child_id: childId })
      .first();

    if (!relationship) {
      throw new AppError(403, 'You do not have permission to view this child');
    }

    const lessons = await db('lesson_progress as lp')
      .join('lessons as l', 'lp.lesson_id', 'l.id')
      .where('lp.student_id', childId)
      .orderBy('lp.completed_at', 'desc')
      .limit(10)
      .select('l.id', 'l.title', 'lp.completed_at as completedAt');

    return lessons;
  }
}
