import express, { Router, Request, Response } from 'express';
import { ParentService } from '../services/parentService';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';

const router: Router = express.Router();

// GET /api/parents/children - Get parent's children
router.get(
  '/children',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const parentId = (req as any).userId;
    const children = await ParentService.getChildren(parentId);

    res.json({
      message: 'Children retrieved successfully',
      data: {
        children,
        count: children.length,
      },
    });
  })
);

// GET /api/parents/children/:childId/progress - Get child's progress
router.get(
  '/children/:childId/progress',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const parentId = (req as any).userId;
    const { childId } = req.params;

    const progress = await ParentService.getChildProgress(parentId, childId);

    res.json({
      message: 'Child progress retrieved successfully',
      data: progress,
    });
  })
);

// GET /api/parents/children/:childId/achievements - Get child's achievements
router.get(
  '/children/:childId/achievements',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const parentId = (req as any).userId;
    const { childId } = req.params;

    const achievements = await ParentService.getChildAchievements(parentId, childId);

    res.json({
      message: 'Child achievements retrieved successfully',
      data: {
        achievements,
        count: achievements.length,
      },
    });
  })
);

// GET /api/parents/children/:childId/lessons - Get child's recent lessons
router.get(
  '/children/:childId/lessons',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const parentId = (req as any).userId;
    const { childId } = req.params;

    const lessons = await ParentService.getChildRecentLessons(parentId, childId);

    res.json({
      message: 'Child lessons retrieved successfully',
      data: {
        lessons,
        count: lessons.length,
      },
    });
  })
);

export default router;
