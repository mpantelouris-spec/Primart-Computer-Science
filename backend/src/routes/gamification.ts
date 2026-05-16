import express, { Router, Request, Response } from 'express';
import { GamificationService } from '../services/gamificationService';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';

const router: Router = express.Router();

// GET /api/gamification/xp - Get student XP and level
router.get(
  '/xp',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const studentId = (req as any).userId;

    const student = await (async () => {
      const db = require('../database/connection').default;
      return db('student_profiles').where('user_id', studentId).first();
    })();

    const level = GamificationService.calculateLevel(student.xp);
    const nextLevelXP = GamificationService.getXPForNextLevel(student.xp);
    const progress = GamificationService.getXPProgress(student.xp);

    res.json({
      message: 'XP data retrieved successfully',
      data: {
        xp: student.xp,
        level,
        nextLevelXP,
        progress,
        streak: student.streak,
      },
    });
  })
);

// GET /api/gamification/achievements - Get student achievements
router.get(
  '/achievements',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const studentId = (req as any).userId;

    const achievements = await GamificationService.getAchievements(studentId);

    res.json({
      message: 'Achievements retrieved successfully',
      data: {
        achievements,
        count: achievements.length,
      },
    });
  })
);

// GET /api/gamification/badges - Get all available badges
router.get(
  '/badges',
  asyncHandler(async (req: Request, res: Response) => {
    const badges = await GamificationService.getAllBadges();

    res.json({
      message: 'Badges retrieved successfully',
      data: {
        badges,
      },
    });
  })
);

// GET /api/gamification/leaderboard - Get leaderboard
router.get(
  '/leaderboard',
  asyncHandler(async (req: Request, res: Response) => {
    const { classId, limit } = req.query;

    const leaderboard = await GamificationService.getLeaderboard(
      limit ? parseInt(limit as string) : 10,
      classId as string | undefined
    );

    res.json({
      message: 'Leaderboard retrieved successfully',
      data: {
        leaderboard,
      },
    });
  })
);

// POST /api/gamification/streak - Update streak
router.post(
  '/streak',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const studentId = (req as any).userId;

    const streak = await GamificationService.updateStreak(studentId);

    res.json({
      message: 'Streak updated',
      data: {
        streak,
      },
    });
  })
);

// GET /api/gamification/streaks - Get streak info
router.get(
  '/streaks',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const studentId = (req as any).userId;

    const db = require('../database/connection').default;
    const student = await db('student_profiles')
      .where('user_id', studentId)
      .first();

    res.json({
      message: 'Streak retrieved successfully',
      data: {
        streak: student?.streak || 0,
        lastActivity: student?.last_activity,
      },
    });
  })
);

export default router;
