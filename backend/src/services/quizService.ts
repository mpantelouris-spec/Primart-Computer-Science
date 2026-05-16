import db from '../database/connection';
import logger from '../utils/logger';
import { Quiz, QuizSubmission, QuizQuestion } from '../types';
import { AppError } from '../middleware/errorHandler';
import { v4 as uuidv4 } from 'uuid';

export class QuizService {
  /**
   * Get quiz by ID with questions
   */
  static async getQuizById(quizId: string): Promise<Quiz> {
    const quiz = await db('quizzes').where('id', quizId).first();

    if (!quiz) {
      throw new AppError(404, 'Quiz not found');
    }

    // Get questions
    const questions = await db('quiz_questions')
      .where('quiz_id', quizId)
      .orderBy('order_index');

    // Get options for each question
    const questionsWithOptions = await Promise.all(
      questions.map(async (q) => {
        const options = await db('quiz_question_options')
          .where('question_id', q.id)
          .orderBy('order_index');

        return {
          ...q,
          options,
        };
      })
    );

    return {
      ...quiz,
      questions: questionsWithOptions,
    };
  }

  /**
   * Get quiz by lesson ID
   */
  static async getQuizByLessonId(lessonId: string): Promise<Quiz | null> {
    const quiz = await db('quizzes').where('lesson_id', lessonId).first();

    if (!quiz) {
      return null;
    }

    return this.getQuizById(quiz.id);
  }

  /**
   * Submit quiz answers and return score
   */
  static async submitQuiz(
    studentId: string,
    quizId: string,
    answers: Record<string, string>
  ): Promise<{
    submission: QuizSubmission;
    score: number;
    totalPoints: number;
    percentage: number;
    feedback: { questionId: string; correct: boolean; explanation?: string }[];
  }> {
    // Get quiz with questions
    const quiz = await this.getQuizById(quizId);

    if (!quiz) {
      throw new AppError(404, 'Quiz not found');
    }

    let totalPoints = 0;
    let earnedPoints = 0;
    const feedback: { questionId: string; correct: boolean; explanation?: string }[] = [];

    // Grade each question
    for (const question of quiz.questions) {
      totalPoints += 10; // Each question worth 10 points

      const studentAnswer = answers[question.id];
      const isCorrect = studentAnswer === question.correct_answer;

      if (isCorrect) {
        earnedPoints += 10;
      }

      feedback.push({
        questionId: question.id,
        correct: isCorrect,
        explanation: question.explanation,
      });
    }

    const percentage = Math.round((earnedPoints / totalPoints) * 100);

    // Save submission
    const [submission] = await db('quiz_submissions')
      .insert({
        id: uuidv4(),
        student_id: studentId,
        quiz_id: quizId,
        score: earnedPoints,
        total_points: totalPoints,
        submitted_at: new Date(),
      })
      .onConflict(['student_id', 'quiz_id'])
      .merge()
      .returning('*');

    logger.info(
      `Quiz ${quizId} submitted by student ${studentId}: ${earnedPoints}/${totalPoints}`
    );

    return {
      submission,
      score: earnedPoints,
      totalPoints,
      percentage,
      feedback,
    };
  }

  /**
   * Get quiz results for a student
   */
  static async getQuizResults(
    studentId: string,
    quizId: string
  ): Promise<QuizSubmission | null> {
    const submission = await db('quiz_submissions')
      .where({
        student_id: studentId,
        quiz_id: quizId,
      })
      .first();

    return submission || null;
  }

  /**
   * Get student's quiz submissions
   */
  static async getStudentQuizzes(studentId: string): Promise<QuizSubmission[]> {
    const submissions = await db('quiz_submissions')
      .where('student_id', studentId)
      .orderBy('submitted_at', 'desc');

    return submissions;
  }

  /**
   * Check if student passed quiz (>= 70%)
   */
  static async hasPassedQuiz(studentId: string, quizId: string): Promise<boolean> {
    const submission = await this.getQuizResults(studentId, quizId);

    if (!submission) {
      return false;
    }

    const percentage = Math.round((submission.score / submission.total_points) * 100);
    return percentage >= 70;
  }

  /**
   * Get all quizzes for a lesson
   */
  static async getQuizzesForLesson(lessonId: string): Promise<Quiz[]> {
    const quizzes = await db('quizzes').where('lesson_id', lessonId);

    return Promise.all(quizzes.map((q) => this.getQuizById(q.id)));
  }

  /**
   * Calculate XP earned based on quiz performance
   */
  static calculateQuizXP(percentage: number, baseXP: number = 50): number {
    if (percentage < 50) return 0; // Failed
    if (percentage < 70) return Math.round(baseXP * 0.5); // Partial credit
    if (percentage < 90) return baseXP; // Pass
    return Math.round(baseXP * 1.5); // Excellent!
  }
}
