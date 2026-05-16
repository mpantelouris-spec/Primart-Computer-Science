import express, { Router, Request, Response } from 'express';
import { ProjectService } from '../services/projectService';
import { AppError, asyncHandler } from '../middleware/errorHandler';
import { authenticate } from '../middleware/auth';

const router: Router = express.Router();

// GET /api/projects - Get student's projects
router.get(
  '/',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const studentId = (req as any).userId;
    const { type, public: isPublic } = req.query;

    const projects = await ProjectService.getStudentProjects(studentId, {
      type: type as string | undefined,
      public: isPublic === 'true',
    });

    res.json({
      message: 'Projects retrieved successfully',
      data: {
        projects,
        count: projects.length,
      },
    });
  })
);

// POST /api/projects - Create new project
router.post(
  '/',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const studentId = (req as any).userId;
    const { title, projectType, code, description, language } = req.body;

    const project = await ProjectService.createProject(
      studentId,
      title,
      projectType,
      code,
      description,
      language
    );

    res.status(201).json({
      message: 'Project created successfully',
      data: {
        project,
      },
    });
  })
);

// GET /api/projects/:id - Get project details
router.get(
  '/:id',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;

    const project = await ProjectService.getProjectById(id);

    // Check permission (owner or public)
    if (project.student_id !== studentId && !project.is_public) {
      throw new AppError(403, 'You do not have permission to view this project');
    }

    res.json({
      message: 'Project retrieved successfully',
      data: {
        project,
      },
    });
  })
);

// PUT /api/projects/:id - Update project
router.put(
  '/:id',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;
    const { title, code, description } = req.body;

    const project = await ProjectService.updateProject(
      id,
      studentId,
      title,
      code,
      description
    );

    res.json({
      message: 'Project updated successfully',
      data: {
        project,
      },
    });
  })
);

// DELETE /api/projects/:id - Delete project
router.delete(
  '/:id',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;

    await ProjectService.deleteProject(id, studentId);

    res.json({
      message: 'Project deleted successfully',
      data: {},
    });
  })
);

// POST /api/projects/:id/version - Save project version
router.post(
  '/:id/version',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;
    const { code } = req.body;

    if (!code) {
      throw new AppError(400, 'Code is required');
    }

    const result = await ProjectService.saveVersion(id, studentId, code);

    res.json({
      message: 'Project version saved successfully',
      data: {
        ...result,
      },
    });
  })
);

// GET /api/projects/:id/versions - Get project versions
router.get(
  '/:id/versions',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;

    const versions = await ProjectService.getProjectVersions(id, studentId);

    res.json({
      message: 'Project versions retrieved successfully',
      data: {
        versions,
      },
    });
  })
);

// POST /api/projects/:id/share - Share project with teacher
router.post(
  '/:id/share',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;
    const { teacherId } = req.body;

    const project = await ProjectService.shareWithTeacher(id, studentId, teacherId);

    res.json({
      message: 'Project shared with teacher',
      data: {
        project,
      },
    });
  })
);

// POST /api/projects/:id/public - Set project as public
router.post(
  '/:id/public',
  authenticate,
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;
    const studentId = (req as any).userId;
    const { isPublic } = req.body;

    const project = await ProjectService.setPublic(id, studentId, isPublic);

    res.json({
      message: `Project set to ${isPublic ? 'public' : 'private'}`,
      data: {
        project,
      },
    });
  })
);

// GET /api/projects/public/showcase - Get public projects for showcase
router.get(
  '/public/showcase',
  asyncHandler(async (req: Request, res: Response) => {
    const { limit } = req.query;

    const projects = await ProjectService.getPublicProjects(
      limit ? parseInt(limit as string) : 20
    );

    res.json({
      message: 'Public projects retrieved successfully',
      data: {
        projects,
      },
    });
  })
);

export default router;
