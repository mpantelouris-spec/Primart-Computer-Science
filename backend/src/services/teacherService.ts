import db from '../database/connection';
import logger from '../utils/logger';
import { Class } from '../types';
import { AppError } from '../middleware/errorHandler';
import { v4 as uuidv4 } from 'uuid';

export class TeacherService {
  /**
   * Create a class
   */
  static async createClass(
    teacherId: string,
    name: string,
    yearGroup: number,
    description?: string
  ): Promise<Class> {
    if (!name || !yearGroup) {
      throw new AppError(400, 'Class name and year group are required');
    }

    const classId = uuidv4();

    try {
      const [newClass] = await db('classes')
        .insert({
          id: classId,
          teacher_id: teacherId,
          name,
          year_group: yearGroup,
          description,
          created_at: new Date(),
          updated_at: new Date(),
        })
        .returning('*');

      logger.info(`Class created: ${classId} by teacher ${teacherId}`);

      return newClass;
    } catch (error) {
      logger.error('Class creation error:', error);
      throw new AppError(500, 'Failed to create class');
    }
  }

  /**
   * Get teacher's classes
   */
  static async getTeacherClasses(teacherId: string): Promise<Class[]> {
    const classes = await db('classes')
      .where('teacher_id', teacherId)
      .orderBy('created_at', 'desc');

    return classes;
  }

  /**
   * Get class by ID
   */
  static async getClassById(classId: string): Promise<Class> {
    const c = await db('classes').where('id', classId).first();

    if (!c) {
      throw new AppError(404, 'Class not found');
    }

    return c;
  }

  /**
   * Get class students with progress
   */
  static async getClassStudents(
    classId: string,
    teacherId: string
  ): Promise<
    {
      id: string;
      username: string;
      email: string;
      xp: number;
      level: number;
      lessonsCompleted: number;
    }[]
  > {
    // Verify teacher owns class
    const c = await this.getClassById(classId);
    if (c.teacher_id !== teacherId) {
      throw new AppError(403, 'You do not have permission to view this class');
    }

    const students = await db('class_enrollments as ce')
      .join('users', 'ce.student_id', 'users.id')
      .join('student_profiles as sp', 'ce.student_id', 'sp.user_id')
      .where('ce.class_id', classId)
      .select(
        'users.id',
        'users.username',
        'users.email',
        'sp.xp',
        'sp.level'
      );

    // Get lessons completed for each student
    const studentsWithProgress = await Promise.all(
      students.map(async (student) => {
        const progress = await db('lesson_progress')
          .where({
            student_id: student.id,
            completed: true,
          })
          .count('* as count')
          .first();

        return {
          ...student,
          lessonsCompleted: (progress as any)?.count || 0,
        };
      })
    );

    return studentsWithProgress;
  }

  /**
   * Add student to class
   */
  static async addStudentToClass(
    classId: string,
    studentId: string,
    teacherId: string
  ): Promise<void> {
    // Verify teacher owns class
    const c = await this.getClassById(classId);
    if (c.teacher_id !== teacherId) {
      throw new AppError(403, 'You do not have permission to modify this class');
    }

    // Verify student exists
    const student = await db('users').where('id', studentId).first();
    if (!student) {
      throw new AppError(404, 'Student not found');
    }

    try {
      await db('class_enrollments')
        .insert({
          id: uuidv4(),
          class_id: classId,
          student_id: studentId,
          enrolled_at: new Date(),
        })
        .onConflict(['class_id', 'student_id'])
        .ignore();

      logger.info(`Student ${studentId} added to class ${classId}`);
    } catch (error) {
      logger.error('Error adding student to class:', error);
      throw new AppError(500, 'Failed to add student to class');
    }
  }

  /**
   * Remove student from class
   */
  static async removeStudentFromClass(
    classId: string,
    studentId: string,
    teacherId: string
  ): Promise<void> {
    // Verify teacher owns class
    const c = await this.getClassById(classId);
    if (c.teacher_id !== teacherId) {
      throw new AppError(403, 'You do not have permission to modify this class');
    }

    await db('class_enrollments')
      .where({ class_id: classId, student_id: studentId })
      .delete();

    logger.info(`Student ${studentId} removed from class ${classId}`);
  }

  /**
   * Get class analytics
   */
  static async getClassAnalytics(classId: string, teacherId: string): Promise<{
    totalStudents: number;
    avgXP: number;
    avgLevel: number;
    lessonCompletionRate: number;
    topStudents: { username: string; xp: number }[];
  }> {
    // Verify teacher owns class
    const c = await this.getClassById(classId);
    if (c.teacher_id !== teacherId) {
      throw new AppError(403, 'You do not have permission to view this class');
    }

    const students = await this.getClassStudents(classId, teacherId);

    const totalStudents = students.length;
    const avgXP = totalStudents > 0
      ? Math.round(students.reduce((sum, s) => sum + s.xp, 0) / totalStudents)
      : 0;
    const avgLevel = totalStudents > 0
      ? Math.round(students.reduce((sum, s) => sum + s.level, 0) / totalStudents)
      : 0;

    // Calculate completion rate
    const totalLessons = (
      await db('lessons').count('* as count').first()
    ) as any;
    const totalCompleted = students.reduce(
      (sum, s) => sum + s.lessonsCompleted,
      0
    );
    const lessonCompletionRate =
      totalLessons.count > 0
        ? Math.round(
            (totalCompleted / (totalLessons.count * totalStudents)) * 100
          )
        : 0;

    const topStudents = students
      .sort((a, b) => b.xp - a.xp)
      .slice(0, 5)
      .map((s) => ({ username: s.username, xp: s.xp }));

    return {
      totalStudents,
      avgXP,
      avgLevel,
      lessonCompletionRate,
      topStudents,
    };
  }
}
