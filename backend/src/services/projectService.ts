import db from '../database/connection';
import logger from '../utils/logger';
import { Project } from '../types';
import { AppError } from '../middleware/errorHandler';
import { v4 as uuidv4 } from 'uuid';

export class ProjectService {
  /**
   * Create a new project
   */
  static async createProject(
    studentId: string,
    title: string,
    projectType: string,
    code: string,
    description?: string,
    language?: string
  ): Promise<Project> {
    if (!title || !projectType || !code) {
      throw new AppError(400, 'Title, project type, and code are required');
    }

    const projectId = uuidv4();

    try {
      const [project] = await db('projects')
        .insert({
          id: projectId,
          student_id: studentId,
          title,
          description,
          code,
          project_type: projectType,
          language,
          is_public: false,
          shared_with_teacher: false,
          created_at: new Date(),
          updated_at: new Date(),
        })
        .returning('*');

      logger.info(`Project created: ${projectId} by student ${studentId}`);

      return project;
    } catch (error) {
      logger.error('Project creation error:', error);
      throw new AppError(500, 'Failed to create project');
    }
  }

  /**
   * Get project by ID
   */
  static async getProjectById(projectId: string): Promise<Project> {
    const project = await db('projects').where('id', projectId).first();

    if (!project) {
      throw new AppError(404, 'Project not found');
    }

    return project;
  }

  /**
   * Get all projects for a student
   */
  static async getStudentProjects(
    studentId: string,
    filters?: { type?: string; public?: boolean }
  ): Promise<Project[]> {
    let query = db('projects').where('student_id', studentId);

    if (filters?.type) {
      query = query.where('project_type', filters.type);
    }

    if (filters?.public !== undefined) {
      query = query.where('is_public', filters.public);
    }

    const projects = await query.orderBy('created_at', 'desc');

    return projects;
  }

  /**
   * Update project code
   */
  static async updateProject(
    projectId: string,
    studentId: string,
    title?: string,
    code?: string,
    description?: string
  ): Promise<Project> {
    // Verify ownership
    const project = await this.getProjectById(projectId);

    if (project.student_id !== studentId) {
      throw new AppError(403, 'You do not have permission to edit this project');
    }

    const updates: any = {
      updated_at: new Date(),
    };

    if (title) updates.title = title;
    if (code) updates.code = code;
    if (description !== undefined) updates.description = description;

    const [updated] = await db('projects')
      .where('id', projectId)
      .update(updates)
      .returning('*');

    logger.info(`Project ${projectId} updated by student ${studentId}`);

    return updated;
  }

  /**
   * Save project version
   */
  static async saveVersion(
    projectId: string,
    studentId: string,
    code: string
  ): Promise<{ version: number }> {
    // Verify ownership
    const project = await this.getProjectById(projectId);

    if (project.student_id !== studentId) {
      throw new AppError(403, 'You do not have permission to version this project');
    }

    // Get latest version number
    const latestVersion = await db('project_versions')
      .where('project_id', projectId)
      .max('version_number as maxVersion')
      .first();

    const nextVersion = (latestVersion?.maxVersion || 0) + 1;

    await db('project_versions').insert({
      id: uuidv4(),
      project_id: projectId,
      code,
      version_number: nextVersion,
      created_at: new Date(),
    });

    logger.info(`Project ${projectId} version ${nextVersion} saved`);

    return { version: nextVersion };
  }

  /**
   * Get project versions
   */
  static async getProjectVersions(
    projectId: string,
    studentId: string
  ): Promise<
    { version: number; created_at: Date; code: string }[]
  > {
    // Verify ownership
    const project = await this.getProjectById(projectId);

    if (project.student_id !== studentId) {
      throw new AppError(403, 'You do not have permission to view this project');
    }

    const versions = await db('project_versions')
      .where('project_id', projectId)
      .select('version_number as version', 'created_at', 'code')
      .orderBy('version_number', 'desc');

    return versions;
  }

  /**
   * Delete project
   */
  static async deleteProject(
    projectId: string,
    studentId: string
  ): Promise<void> {
    // Verify ownership
    const project = await this.getProjectById(projectId);

    if (project.student_id !== studentId) {
      throw new AppError(403, 'You do not have permission to delete this project');
    }

    // Delete versions first
    await db('project_versions').where('project_id', projectId).delete();

    // Delete project
    await db('projects').where('id', projectId).delete();

    logger.info(`Project ${projectId} deleted by student ${studentId}`);
  }

  /**
   * Share project with teacher
   */
  static async shareWithTeacher(
    projectId: string,
    studentId: string,
    teacherId?: string
  ): Promise<Project> {
    // Verify ownership
    const project = await this.getProjectById(projectId);

    if (project.student_id !== studentId) {
      throw new AppError(403, 'You do not have permission to share this project');
    }

    const [updated] = await db('projects')
      .where('id', projectId)
      .update({
        shared_with_teacher: true,
        updated_at: new Date(),
      })
      .returning('*');

    logger.info(`Project ${projectId} shared with teacher by student ${studentId}`);

    return updated;
  }

  /**
   * Set project as public
   */
  static async setPublic(
    projectId: string,
    studentId: string,
    isPublic: boolean
  ): Promise<Project> {
    // Verify ownership
    const project = await this.getProjectById(projectId);

    if (project.student_id !== studentId) {
      throw new AppError(403, 'You do not have permission to modify this project');
    }

    const [updated] = await db('projects')
      .where('id', projectId)
      .update({
        is_public: isPublic,
        updated_at: new Date(),
      })
      .returning('*');

    logger.info(
      `Project ${projectId} set to ${isPublic ? 'public' : 'private'} by student ${studentId}`
    );

    return updated;
  }

  /**
   * Get public projects for showcase
   */
  static async getPublicProjects(limit: number = 20): Promise<(Project & { studentName: string })[]> {
    const projects = await db('projects')
      .where('is_public', true)
      .join('users', 'projects.student_id', 'users.id')
      .select('projects.*', 'users.username as studentName')
      .orderBy('projects.created_at', 'desc')
      .limit(limit);

    return projects;
  }
}
