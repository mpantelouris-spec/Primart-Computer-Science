import express, { Router, Request, Response } from 'express';
import { QuizService } from '../services/quizService';
import { LessonService } from '../services/lessonService';
import { AppError, asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';

const router: Router = express.Router();

// GET /api/quizzes/:id - Get quiz with questions
router.get(
  '/:id',
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const quiz = await QuizService.getQuizById(id);

    res.json({
      message: 'Quiz retrieved successfully',
      data: {
        quiz,
      },
    });
  })
);

// POST /api/quizzes/:id/submit - Submit quiz answers
router.post(
  '/:id/submit',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;
    const { answers, lessonId } = req.body;

    if (!answers || typeof answers !== 'object') {
      throw new AppError(400, 'Answers object is required');
    }

    const result = await QuizService.submitQuiz(studentId, id, answers);

    // Award XP based on quiz performance
    const xpEarned = QuizService.calculateQuizXP(result.percentage);

    // Update lesson progress if provided
    if (lessonId) {
      await LessonService.markLessonComplete(studentId, lessonId, xpEarned);
    }

    res.json({
      message: 'Quiz submitted successfully',
      data: {
        submission: result.submission,
        score: result.score,
        totalPoints: result.totalPoints,
        percentage: result.percentage,
        xpEarned,
        feedback: result.feedback,
      },
    });
  })
);

// GET /api/quizzes/:id/results - Get quiz results
router.get(
  '/:id/results',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;

    const results = await QuizService.getQuizResults(studentId, id);

    if (!results) {
      return res.json({
        message: 'No results yet',
        data: {
          results: null,
        },
      });
    }

    const percentage = Math.round((results.score / results.total_points) * 100);

    res.json({
      message: 'Quiz results retrieved successfully',
      data: {
        results,
        percentage,
      },
    });
  })
);

// GET /api/quizzes/lesson/:lessonId - Get quiz for lesson
router.get(
  '/lesson/:lessonId',
  asyncHandler(async (req: Request, res: Response) => {
    const { lessonId } = req.params;

    const quiz = await QuizService.getQuizByLessonId(lessonId);

    res.json({
      message: 'Quiz retrieved successfully',
      data: {
        quiz: quiz || null,
      },
    });
  })
);

export default router;
