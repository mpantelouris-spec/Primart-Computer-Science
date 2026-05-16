import express, { Router, Request, Response } from 'express';
import { AdminService } from '../services/adminService';
import { asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';
import db from '../database/connection';
import { AppError } from '../middleware/errorHandler';

const router: Router = express.Router();

// Middleware to check admin role
const isAdmin = async (req: Request, res: Response, next: Function) => {
  const user = await db('users').where('id', (req as any).userId).first();
  if (!user || user.role !== 'admin') {
    throw new AppError(403, 'Admin access required');
  }
  next();
};

// GET /api/admin/stats - Get platform statistics
router.get(
  '/stats',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    await isAdmin(req, res, () => {});
    const stats = await AdminService.getPlatformStats();

    res.json({
      message: 'Platform statistics retrieved successfully',
      data: stats,
    });
  })
);

// GET /api/admin/users - Get all users
router.get(
  '/users',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    await isAdmin(req, res, () => {});
    const { limit = 20, offset = 0, role } = req.query;

    const users = await AdminService.getAllUsers(
      parseInt(limit as string) || 20,
      parseInt(offset as string) || 0,
      role as string | undefined
    );

    res.json({
      message: 'Users retrieved successfully',
      data: {
        users,
        count: users.length,
      },
    });
  })
);

// GET /api/admin/user-stats - Get user statistics
router.get(
  '/user-stats',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    await isAdmin(req, res, () => {});
    const stats = await AdminService.getUserStats();

    res.json({
      message: 'User statistics retrieved successfully',
      data: stats,
    });
  })
);

// GET /api/admin/engagement - Get engagement metrics
router.get(
  '/engagement',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    await isAdmin(req, res, () => {});
    const metrics = await AdminService.getEngagementMetrics();

    res.json({
      message: 'Engagement metrics retrieved successfully',
      data: metrics,
    });
  })
);

// GET /api/admin/top-students - Get top students
router.get(
  '/top-students',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    await isAdmin(req, res, () => {});
    const { limit = 10 } = req.query;

    const students = await AdminService.getTopStudents(parseInt(limit as string) || 10);

    res.json({
      message: 'Top students retrieved successfully',
      data: {
        students,
        count: students.length,
      },
    });
  })
);

export default router;
