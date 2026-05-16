import express, { Router, Request, Response } from 'express';
import { TeacherService } from '../services/teacherService';
import { AppError, asyncHandler } from '../middleware/errorHandler';
import { authenticate, authorize } from '../middleware/auth';

const router: Router = express.Router();

// GET /api/classes - Get teacher's classes
router.get(
  '/',
  authenticate,
  authorize('teacher'),
  asyncHandler(async (req: Request, res: Response) => {
    const teacherId = (req as any).userId;

    const classes = await TeacherService.getTeacherClasses(teacherId);

    res.json({
      message: 'Classes retrieved successfully',
      data: {
        classes,
        count: classes.length,
      },
    });
  })
);

// POST /api/classes - Create class
router.post(
  '/',
  authenticate,
  authorize('teacher'),
  asyncHandler(async (req: Request, res: Response) => {
    const teacherId = (req as any).userId;
    const { name, yearGroup, description } = req.body;

    const newClass = await TeacherService.createClass(
      teacherId,
      name,
      yearGroup,
      description
    );

    res.status(201).json({
      message: 'Class created successfully',
      data: {
        class: newClass,
      },
    });
  })
);

// GET /api/classes/:id - Get class details
router.get(
  '/:id',
  authenticate,
  authorize('teacher'),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const teacherId = (req as any).userId;

    const c = await TeacherService.getClassById(id);

    if (c.teacher_id !== teacherId) {
      throw new AppError(403, 'You do not have permission to view this class');
    }

    res.json({
      message: 'Class retrieved successfully',
      data: {
        class: c,
      },
    });
  })
);

// GET /api/classes/:id/students - Get class students
router.get(
  '/:id/students',
  authenticate,
  authorize('teacher'),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const teacherId = (req as any).userId;

    const students = await TeacherService.getClassStudents(id, teacherId);

    res.json({
      message: 'Class students retrieved successfully',
      data: {
        students,
        count: students.length,
      },
    });
  })
);

// POST /api/classes/:id/students - Add student to class
router.post(
  '/:id/students',
  authenticate,
  authorize('teacher'),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const teacherId = (req as any).userId;
    const { studentId } = req.body;

    if (!studentId) {
      throw new AppError(400, 'Student ID is required');
    }

    await TeacherService.addStudentToClass(id, studentId, teacherId);

    res.json({
      message: 'Student added to class',
      data: {},
    });
  })
);

// DELETE /api/classes/:id/students/:studentId - Remove student from class
router.delete(
  '/:id/students/:studentId',
  authenticate,
  authorize('teacher'),
  asyncHandler(async (req: Request, res: Response) => {
    const { id, studentId } = req.params;
    const teacherId = (req as any).userId;

    await TeacherService.removeStudentFromClass(id, studentId, teacherId);

    res.json({
      message: 'Student removed from class',
      data: {},
    });
  })
);

// GET /api/classes/:id/analytics - Get class analytics
router.get(
  '/:id/analytics',
  authenticate,
  authorize('teacher'),
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const teacherId = (req as any).userId;

    const analytics = await TeacherService.getClassAnalytics(id, teacherId);

    res.json({
      message: 'Analytics retrieved successfully',
      data: {
        ...analytics,
      },
    });
  })
);

export default router;
