'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLessonStore } from '@/store/lessonStore';
import { useGamificationStore } from '@/store/gamificationStore';
import { lessonsAPI, progressAPI } from '@/lib/api';
import { Lesson, LessonProgress } from '@/types';

export const StudentDashboard: React.FC = () => {
  const [lessons, setLessons] = useState<(Lesson & { progress?: LessonProgress })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { xp, level, streak, nextLevelXP } = useGamificationStore();

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        // Load lessons
        const lessonsRes = await lessonsAPI.getAll({ yearGroup: 3 });
        setLessons(lessonsRes.data.lessons);

        // Load gamification data
        const xpRes = await progressAPI.getXP();
        useGamificationStore.setState({
          xp: xpRes.data.xp,
          level: xpRes.data.level,
          nextLevelXP: xpRes.data.nextLevelXP,
        });

        const streakRes = await progressAPI.getStreaks();
        useGamificationStore.setState({
          streak: streakRes.data.streak,
        });

        const achievementsRes = await progressAPI.getAchievements();
        useGamificationStore.setState({
          achievements: achievementsRes.data.achievements,
        });
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const progressPercentage = Math.min(((xp % nextLevelXP) / nextLevelXP) * 100, 100);
  const xpToNextLevel = nextLevelXP - (xp % nextLevelXP);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-accent-purple text-white rounded-lg p-8 shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Welcome, Learner! 👋</h1>
        <p className="text-blue-100">
          Continue your computer science adventure. You''re doing amazing!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-4">
        {/* XP Card */}
        <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-primary-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-600 font-semibold">XP Points</h3>
            <span className="text-2xl">⭐</span>
          </div>
          <p className="text-3xl font-bold text-primary-600">{xp}</p>
          <div className="mt-3 bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">{xpToNextLevel} XP to next level</p>
        </div>

        {/* Level Card */}
        <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-accent-purple">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-600 font-semibold">Level</h3>
            <span className="text-2xl">🎖️</span>
          </div>
          <p className="text-3xl font-bold text-accent-purple">{level}</p>
          <p className="text-sm text-gray-600 mt-2">Novice → Expert</p>
        </div>

        {/* Streak Card */}
        <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-accent-orange">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-600 font-semibold">Streak</h3>
            <span className="text-2xl">🔥</span>
          </div>
          <p className="text-3xl font-bold text-accent-orange">{streak}</p>
          <p className="text-sm text-gray-600 mt-2">Days in a row</p>
        </div>

        {/* Lessons Card */}
        <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-accent-green">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-600 font-semibold">Lessons</h3>
            <span className="text-2xl">📚</span>
          </div>
          <p className="text-3xl font-bold text-accent-green">
            {lessons.filter((l) => l.progress?.completed).length}/{lessons.length}
          </p>
          <p className="text-sm text-gray-600 mt-2">Completed this year</p>
        </div>
      </div>

      {/* Lessons Section */}
      <div>
        <h2 className="text-2xl font-bold mb-4">📖 Year 3 Lessons</h2>

        {loading ? (
          <div className="grid md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-200 rounded-lg h-40 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
            {error}
          </div>
        ) : lessons.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 text-gray-600 px-4 py-3 rounded-lg text-center">
            No lessons available yet. Check back soon!
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lessons.map((lesson) => {
              const isCompleted = lesson.progress?.completed;
              return (
                <Link
                  key={lesson.id}
                  href={`/lesson/${lesson.id}`}
                  className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition border-l-4 border-primary-500"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                        Week {lesson.week}
                      </span>
                      {isCompleted && (
                        <span className="text-xl" title="Completed">
                          ✅
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600">
                      {lesson.title}
                    </h3>

                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {lesson.content_markdown?.substring(0, 100)}...
                    </p>

                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>⏱️ {lesson.time_estimate_minutes} min</span>
                      <span>{lesson.difficulty_level}</span>
                    </div>

                    {isCompleted && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <span className="text-xs text-success font-semibold">
                          +{lesson.progress?.xp_earned || 0} XP earned
                        </span>
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Action Buttons */}
      <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
        <h3 className="font-bold text-lg mb-4">🚀 Next Steps</h3>
        <div className="grid md:grid-cols-3 gap-3">
          <Link
            href="/lessons?filter=incomplete"
            className="bg-primary-500 text-white px-4 py-3 rounded-lg hover:bg-primary-600 transition text-center font-semibold"
          >
            Continue Learning
          </Link>
          <Link
            href="/projects"
            className="bg-accent-orange text-white px-4 py-3 rounded-lg hover:bg-orange-600 transition text-center font-semibold"
          >
            My Projects
          </Link>
          <Link
            href="/achievements"
            className="bg-accent-purple text-white px-4 py-3 rounded-lg hover:bg-purple-600 transition text-center font-semibold"
          >
            View Badges
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
