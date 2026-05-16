import db from '../database/connection';
import logger from '../utils/logger';
import { UserAchievement, Badge } from '../types';
import { AppError } from '../middleware/errorHandler';
import { v4 as uuidv4 } from 'uuid';

// XP required for each level
const XP_THRESHOLDS = {
  1: 0,
  2: 100,
  3: 300,
  4: 600,
  5: 1000,
  6: 1500,
  7: 2100,
  8: 2800,
  9: 3600,
  10: 4500,
};

export class GamificationService {
  /**
   * Calculate current level based on XP
   */
  static calculateLevel(xp: number): number {
    for (let level = 10; level >= 1; level--) {
      if (xp >= XP_THRESHOLDS[level as keyof typeof XP_THRESHOLDS]) {
        return level;
      }
    }
    return 1;
  }

  /**
   * Get XP needed for next level
   */
  static getXPForNextLevel(currentXP: number): number {
    const currentLevel = this.calculateLevel(currentXP);
    const nextLevel = Math.min(currentLevel + 1, 10);
    const nextThreshold =
      XP_THRESHOLDS[nextLevel as keyof typeof XP_THRESHOLDS];
    return nextThreshold;
  }

  /**
   * Get XP progress to next level
   */
  static getXPProgress(currentXP: number): {
    current: number;
    needed: number;
    percentage: number;
  } {
    const currentLevel = this.calculateLevel(currentXP);
    const currentThreshold =
      XP_THRESHOLDS[currentLevel as keyof typeof XP_THRESHOLDS];
    const nextThreshold = this.getXPForNextLevel(currentXP);

    const xpInLevel = currentXP - currentThreshold;
    const xpNeeded = nextThreshold - currentThreshold;

    return {
      current: xpInLevel,
      needed: xpNeeded,
      percentage: Math.round((xpInLevel / xpNeeded) * 100),
    };
  }

  /**
   * Award XP to student
   */
  static async awardXP(studentId: string, amount: number): Promise<{
    totalXP: number;
    level: number;
    leveledUp: boolean;
  }> {
    if (amount <= 0) {
      throw new AppError(400, 'XP amount must be positive');
    }

    // Get current XP
    const student = await db('student_profiles')
      .where('user_id', studentId)
      .first();

    if (!student) {
      throw new AppError(404, 'Student profile not found');
    }

    const oldLevel = this.calculateLevel(student.xp);
    const newXP = student.xp + amount;
    const newLevel = this.calculateLevel(newXP);

    // Update student profile
    await db('student_profiles')
      .where('user_id', studentId)
      .update({
        xp: newXP,
        level: newLevel,
        updated_at: new Date(),
      });

    logger.info(`Student ${studentId} awarded ${amount} XP (total: ${newXP})`);

    return {
      totalXP: newXP,
      level: newLevel,
      leveledUp: newLevel > oldLevel,
    };
  }

  /**
   * Check and award badges based on achievements
   */
  static async checkBadges(studentId: string): Promise<UserAchievement[]> {
    const student = await db('student_profiles')
      .where('user_id', studentId)
      .first();

    if (!student) {
      throw new AppError(404, 'Student profile not found');
    }

    const badges = await db('badges');
    const userAchievements = await db('user_achievements')
      .where('user_id', studentId)
      .select('badge_id');

    const earnedBadgeIds = userAchievements.map((a: any) => a.badge_id);
    const newAchievements = [];

    for (const badge of badges) {
      if (earnedBadgeIds.includes(badge.id)) {
        continue; // Already earned
      }

      const shouldEarn = await this.evaluateBadge(badge.slug, studentId);

      if (shouldEarn) {
        const [achievement] = await db('user_achievements')
          .insert({
            id: uuidv4(),
            user_id: studentId,
            badge_id: badge.id,
            earned_at: new Date(),
          })
          .returning('*');

        newAchievements.push(achievement);
        logger.info(
          `Student ${studentId} earned badge: ${badge.slug}`
        );
      }
    }

    return newAchievements;
  }

  /**
   * Evaluate if student should earn a badge
   */
  private static async evaluateBadge(
    slug: string,
    studentId: string
  ): Promise<boolean> {
    const student = await db('student_profiles')
      .where('user_id', studentId)
      .first();

    switch (slug) {
      case 'first_code':
        // Complete first lesson
        const firstLesson = await db('lesson_progress')
          .where({ student_id: studentId, completed: true })
          .first();
        return !!firstLesson;

      case 'bug_buster':
        // Submit 5 quizzes
        const quizzesSubmitted = await db('quiz_submissions')
          .where('student_id', studentId)
          .count('* as count')
          .first();
        return (quizzesSubmitted as any)?.count >= 5;

      case 'creative_coder':
        // Create 3 projects
        const projectsCreated = await db('projects')
          .where('student_id', studentId)
          .count('* as count')
          .first();
        return (projectsCreated as any)?.count >= 3;

      case 'problem_solver':
        // Complete 10 lessons
        const lessonsCompleted = await db('lesson_progress')
          .where({ student_id: studentId, completed: true })
          .count('* as count')
          .first();
        return (lessonsCompleted as any)?.count >= 10;

      case 'week_warrior':
        // 7-day streak
        return student?.streak >= 7;

      case 'month_master':
        // 30-day streak
        return student?.streak >= 30;

      case 'persistence_master':
        // 1000+ XP
        return student?.xp >= 1000;

      default:
        return false;
    }
  }

  /**
   * Get student's achievements
   */
  static async getAchievements(studentId: string): Promise<
    (UserAchievement & { badge: Badge })[]
  > {
    const achievements = await db('user_achievements as ua')
      .join('badges', 'ua.badge_id', 'badges.id')
      .where('ua.user_id', studentId)
      .select('ua.*', 'badges.name', 'badges.slug', 'badges.description', 'badges.icon_url')
      .orderBy('ua.earned_at', 'desc');

    return achievements;
  }

  /**
   * Get all available badges
   */
  static async getAllBadges(): Promise<Badge[]> {
    const badges = await db('badges');
    return badges;
  }

  /**
   * Update streak
   */
  static async updateStreak(studentId: string): Promise<number> {
    const student = await db('student_profiles')
      .where('user_id', studentId)
      .first();

    if (!student) {
      throw new AppError(404, 'Student profile not found');
    }

    // Check if student already has activity today
    const lastActivity = new Date(student.last_activity);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    lastActivity.setHours(0, 0, 0, 0);

    let newStreak = student.streak;

    if (lastActivity < today) {
      // Different day - increment streak
      newStreak = student.streak + 1;
    }

    // Update last activity
    await db('student_profiles')
      .where('user_id', studentId)
      .update({
        streak: newStreak,
        last_activity: new Date(),
        updated_at: new Date(),
      });

    return newStreak;
  }

  /**
   * Get student leaderboard
   */
  static async getLeaderboard(
    limit: number = 10,
    classId?: string
  ): Promise<
    {
      rank: number;
      username: string;
      xp: number;
      level: number;
      lessonsCompleted: number;
    }[]
  > {
    let query = db('users as u')
      .join('student_profiles as sp', 'u.id', 'sp.user_id')
      .leftJoin('lesson_progress as lp', (builder) => {
        builder.on('u.id', '=', 'lp.student_id').andOn('lp.completed', '=', db.raw('true'));
      });

    if (classId) {
      query = query
        .join('class_enrollments as ce', 'u.id', 'ce.student_id')
        .where('ce.class_id', classId);
    }

    const students = await query
      .select('u.username', 'sp.xp', 'sp.level')
      .groupBy('u.id', 'u.username', 'sp.xp', 'sp.level')
      .orderBy('sp.xp', 'desc')
      .limit(limit);

    // Count lessons completed for each
    const leaderboard = await Promise.all(
      students.map(async (student, idx) => {
        const lessonsCompleted = await db('lesson_progress')
          .where({
            student_id: student.id,
            completed: true,
          })
          .count('* as count')
          .first();

        return {
          rank: idx + 1,
          username: student.username,
          xp: student.xp,
          level: student.level,
          lessonsCompleted: (lessonsCompleted as any)?.count || 0,
        };
      })
    );

    return leaderboard;
  }
}
