'use client';

import { useState } from 'react';
import { Quiz } from '@/types';
import { quizzesAPI } from '@/lib/api';

interface QuizComponentProps {
  quiz: Quiz;
  lessonId: string;
  onComplete: (percentage: number, xpEarned: number) => void;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({
  quiz,
  lessonId,
  onComplete,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const allAnswered = quiz.questions.every((q) => answers[q.id]);

  const handleSelectAnswer = (questionId: string, answer: string) => {
    setAnswers({
      ...answers,
      [questionId]: answer,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const response = await quizzesAPI.submit(quiz.id, {
        answers,
        lessonId,
      });

      setResults(response.data.data);
      setSubmitted(true);
      onComplete(response.data.data.percentage, response.data.data.xpEarned);
    } catch (err) {
      console.error('Quiz submission error:', err);
      alert('Failed to submit quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted && results) {
    const passed = results.percentage >= 70;

    return (
      <div className="space-y-6">
        {/* Results Header */}
        <div
          className={`rounded-lg p-8 text-white text-center ${
            passed
              ? 'bg-gradient-to-r from-success to-green-500'
              : 'bg-gradient-to-r from-warning to-orange-500'
          }`}
        >
          <h2 className="text-4xl font-bold mb-2">
            {passed ? '🎉 Great Job!' : '📚 Keep Learning!'}
          </h2>
          <p className="text-xl mb-4">
            You scored {results.percentage}% ({results.score}/{results.totalPoints} points)
          </p>
          <div className="flex justify-center gap-6">
            <div>
              <p className="text-sm opacity-90">XP Earned</p>
              <p className="text-2xl font-bold">+{results.xpEarned}</p>
            </div>
            {passed && (
              <div>
                <p className="text-sm opacity-90">Status</p>
                <p className="text-2xl font-bold">✅ Passed</p>
              </div>
            )}
          </div>
        </div>

        {/* Feedback */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Review Your Answers</h3>
          {results.feedback.map(
            (
              item: { questionId: string; correct: boolean; explanation?: string },
              idx: number
            ) => {
              const question = quiz.questions.find((q) => q.id === item.questionId);
              return (
                <div
                  key={item.questionId}
                  className={`p-4 rounded-lg border-l-4 ${
                    item.correct
                      ? 'bg-green-50 border-success'
                      : 'bg-red-50 border-error'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl">
                      {item.correct ? '✅' : '❌'}
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">
                        Question {idx + 1}: {question?.question_text}
                      </p>
                      {item.explanation && (
                        <p className="text-sm text-gray-700 mt-2">
                          💡 {item.explanation}
                        </p>
                      )}
                      {!item.correct && (
                        <p className="text-sm text-gray-700 mt-2">
                          <strong>Correct answer:</strong> {question?.correct_answer}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            }
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          {!passed && (
            <button
              onClick={() => {
                setCurrentQuestionIndex(0);
                setAnswers({});
                setSubmitted(false);
                setResults(null);
              }}
              className="flex-1 bg-primary-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-600 transition"
            >
              Try Again
            </button>
          )}
          <button
            onClick={() => window.history.back()}
            className="flex-1 bg-gray-300 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-gray-400 transition"
          >
            Back to Lesson
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress */}
      <div>
        <div className="flex justify-between mb-2">
          <span className="font-semibold">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <span className="text-sm text-gray-600">
            {Object.keys(answers).length}/{quiz.questions.length} answered
          </span>
        </div>
        <div className="bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-500 h-2 rounded-full transition-all"
            style={{
              width: `${
                ((currentQuestionIndex + 1) / quiz.questions.length) * 100
              }%`,
            }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-xl font-bold mb-6">{currentQuestion.question_text}</h3>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options?.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSelectAnswer(currentQuestion.id, option.option_text)}
              className={`w-full text-left p-4 rounded-lg border-2 transition ${
                answers[currentQuestion.id] === option.option_text
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 bg-white hover:border-primary-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    answers[currentQuestion.id] === option.option_text
                      ? 'border-primary-500 bg-primary-500'
                      : 'border-gray-300'
                  }`}
                >
                  {answers[currentQuestion.id] === option.option_text && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                <span className="font-medium">{option.option_text}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-4">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="flex-1 bg-gray-300 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          ← Previous
        </button>

        {!isLastQuestion ? (
          <button
            onClick={handleNext}
            disabled={!answers[currentQuestion.id]}
            className="flex-1 bg-primary-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!allAnswered || loading}
            className="flex-1 bg-success text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            {loading ? 'Submitting...' : 'Submit Quiz'}
          </button>
        )}
      </div>

      {/* Answer Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm font-semibold text-blue-900 mb-2">Answer Summary:</p>
        <div className="flex flex-wrap gap-2">
          {quiz.questions.map((q, idx) => (
            <span
              key={q.id}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                answers[q.id]
                  ? 'bg-primary-500'
                  : 'bg-gray-300'
              }`}
            >
              {idx + 1}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizComponent;
