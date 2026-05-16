'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { QuizComponent } from '@/components/lesson/QuizComponent';
import { lessonsAPI } from '@/lib/api';
import { Lesson, Quiz } from '@/types';
import ReactMarkdown from 'react-markdown';

export default function LessonPage() {
  const params = useParams();
  const lessonId = params.id as string;

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [completedLesson, setCompletedLesson] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  useEffect(() => {
    const loadLesson = async () => {
      try {
        setLoading(true);
        const lessonRes = await lessonsAPI.getById(lessonId);
        setLesson(lessonRes.data.lesson);

        // Load quiz
        const quizRes = await lessonsAPI.getQuiz(lessonId);
        setQuiz(quizRes.data.quiz || null);
      } catch (err) {
        setError('Failed to load lesson');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (lessonId) {
      loadLesson();
    }
  }, [lessonId]);

  const handleMarkComplete = async () => {
    try {
      await lessonsAPI.markComplete(lessonId);
      setCompletedLesson(true);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute requiredRole="student">
        <div className="p-6 flex items-center justify-center min-h-screen">
          <div className="animate-spin">
            <div className="h-12 w-12 border-4 border-primary-500 border-t-transparent rounded-full" />
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (error || !lesson) {
    return (
      <ProtectedRoute requiredRole="student">
        <div className="p-6">
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
            {error || 'Lesson not found'}
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute requiredRole="student">
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <span className="text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1 rounded-full">
                Year {lesson.year_group} • Term {lesson.term} • Week {lesson.week}
              </span>
              {completedLesson && (
                <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                  ✅ Completed
                </span>
              )}
            </div>

            <h1 className="text-4xl font-bold mb-4">{lesson.title}</h1>

            <div className="flex flex-wrap gap-6 text-sm text-gray-600">
              <span>⏱️ {lesson.time_estimate_minutes} minutes</span>
              <span>📊 {lesson.difficulty_level} level</span>
              <span>🎯 {lesson.objectives.length} objectives</span>
            </div>
          </div>

          <hr className="my-8" />

          {/* Learning Objectives */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">📚 Learning Objectives</h2>
            <ul className="space-y-2">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-primary-500 font-bold">✓</span>
                  <span className="text-gray-700">{obj}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Keywords */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">🔤 Key Terms</h2>
            <div className="flex flex-wrap gap-2">
              {lesson.keywords.map((keyword, idx) => (
                <span
                  key={idx}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                >
                  {keyword}
                </span>
              ))}
            </div>
          </section>

          <hr className="my-8" />

          {/* Lesson Content */}
          <section className="mb-8 prose prose-sm max-w-none">
            <h2 className="text-2xl font-bold mb-4">📖 Lesson Content</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <ReactMarkdown className="text-gray-700 space-y-4">
                {lesson.content_markdown}
              </ReactMarkdown>
            </div>
          </section>

          {/* Video Section */}
          {lesson.video_url && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">🎬 Video Tutorial</h2>
              <div className="bg-gray-100 rounded-lg overflow-hidden aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src={lesson.video_url}
                  title="Lesson Video"
                  allowFullScreen
                />
              </div>
            </section>
          )}

          <hr className="my-8" />

          {/* Quiz Section */}
          {quiz && (
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">❓ Quick Quiz</h2>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                {!showQuiz ? (
                  <>
                    <p className="text-gray-700 mb-4">
                      Test your knowledge with this quick quiz! You need to answer all questions to complete the lesson.
                    </p>
                    <button
                      onClick={() => setShowQuiz(true)}
                      className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-600"
                    >
                      Start Quiz ({quiz.questions.length} questions)
                    </button>
                  </>
                ) : (
                  <QuizComponent
                    quiz={quiz}
                    lessonId={lessonId}
                    onComplete={(percentage, xpEarned) => {
                      // Quiz will be marked complete via the service
                      if (percentage >= 70) {
                        setCompletedLesson(true);
                      }
                    }}
                  />
                )}
              </div>
            </section>
          )}

          <hr className="my-8" />

          {/* Complete Lesson Button */}
          <div className="flex gap-4">
            {!completedLesson ? (
              <button
                onClick={handleMarkComplete}
                className="bg-success text-white px-8 py-3 rounded-lg font-bold hover:bg-green-600 transition flex items-center gap-2"
              >
                <span>✓</span>
                Mark Lesson Complete
              </button>
            ) : (
              <div className="bg-success/10 border border-success text-success px-8 py-3 rounded-lg font-bold flex items-center gap-2">
                <span>✅</span>
                Lesson Completed! (+50 XP)
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
