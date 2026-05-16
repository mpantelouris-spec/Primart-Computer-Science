import express, { Router, Request, Response } from 'express';
import { LessonService } from '../services/lessonService';
import { AppError, asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';

const router: Router = express.Router();

// IMPORTANT: Put /me routes before /:id to avoid routing conflicts

// GET /api/lessons/me/curriculum - Get student's curriculum lessons
router.get(
  '/me/curriculum',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).userId;
    const { yearGroup } = req.query;

    const lessons = await LessonService.getStudentCurriculumLessons(
      userId,
      yearGroup ? parseInt(yearGroup as string) : undefined
    );

    res.json({
      message: 'Curriculum lessons retrieved successfully',
      data: {
        lessons,
      },
    });
  })
);

// GET /api/lessons/me/progress - Get student's overall progress
router.get(
  '/me/progress',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const userId = (req as any).userId;

    const summary = await LessonService.getProgressSummary(userId);

    res.json({
      message: 'Progress summary retrieved successfully',
      data: {
        ...summary,
      },
    });
  })
);

// GET /api/lessons - Get all lessons with filters
router.get(
  '/',
  asyncHandler(async (req: Request, res: Response) => {
    const { yearGroup, term, week, limit, offset } = req.query;

    const { lessons, total } = await LessonService.getLessons({
      yearGroup: yearGroup ? parseInt(yearGroup as string) : undefined,
      term: term ? parseInt(term as string) : undefined,
      week: week ? parseInt(week as string) : undefined,
      limit: limit ? parseInt(limit as string) : 100,
      offset: offset ? parseInt(offset as string) : 0,
    });

    res.json({
      message: 'Lessons retrieved successfully',
      data: {
        lessons,
        total,
        limit: limit ? parseInt(limit as string) : 100,
        offset: offset ? parseInt(offset as string) : 0,
      },
    });
  })
);

// GET /api/lessons/:id - Get lesson by ID
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const lesson = await LessonService.getLessonById(id);

    res.json({
      message: 'Lesson retrieved successfully',
      data: {
        lesson,
      },
    });
  })
);

// GET /api/lessons/slug/:slug - Get lesson by slug
router.get(
  '/slug/:slug',
  asyncHandler(async (req: Request, res: Response) => {
    const { slug } = req.params;

    const lesson = await LessonService.getLessonBySlug(slug);

    res.json({
      message: 'Lesson retrieved successfully',
      data: {
        lesson,
      },
    });
  })
);

// POST /api/lessons/:id/complete - Mark lesson as complete
router.post(
  '/:id/complete',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).userId;
    const { xpEarned } = req.body;

    const progress = await LessonService.markLessonComplete(
      userId,
      id,
      xpEarned || 50
    );

    res.json({
      message: 'Lesson marked as complete',
      data: {
        progress,
      },
    });
  })
);

// GET /api/lessons/:id/progress - Get student's progress for lesson
router.get(
  '/:id/progress',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const userId = (req as any).userId;

    const progress = await LessonService.getLessonProgressForStudent(userId, id);

    res.json({
      message: 'Progress retrieved successfully',
      data: {
        progress: progress || { completed: false, xp_earned: 0 },
      },
    });
  })
);

export default router;
