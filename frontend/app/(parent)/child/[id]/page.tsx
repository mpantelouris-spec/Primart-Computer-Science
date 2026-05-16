'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';
import { useParams } from 'next/navigation';

interface ChildProgress {
  id: string;
  username: string;
  xp: number;
  level: number;
  streak: number;
  lessonsCompleted: number;
  quizzesCompleted: number;
  projectsCreated: number;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
}

interface Lesson {
  id: string;
  title: string;
  completedAt: string | null;
}

export default function ChildDetailPage() {
  const { token } = useAuthStore();
  const params = useParams();
  const childId = params.id as string;

  const [progress, setProgress] = useState<ChildProgress | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'lessons'>('overview');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [progressRes, achievementsRes, lessonsRes] = await Promise.all([
          fetch(`/api/parents/children/${childId}/progress`, { headers }),
          fetch(`/api/parents/children/${childId}/achievements`, { headers }),
          fetch(`/api/parents/children/${childId}/lessons`, { headers }),
        ]);

        if (!progressRes.ok || !achievementsRes.ok || !lessonsRes.ok) {
          throw new Error('Failed to fetch data');
        }

        const progressData = await progressRes.json();
        const achievementsData = await achievementsRes.json();
        const lessonsData = await lessonsRes.json();

        setProgress(progressData.data);
        setAchievements(achievementsData.data.achievements);
        setLessons(lessonsData.data.lessons);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading data');
      } finally {
        setLoading(false);
      }
    };

    if (token && childId) fetchData();
  }, [token, childId]);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (error) return <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">{error}</div>;
  if (!progress) return <div>No data found</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/parent/dashboard" className="text-blue-600 hover:underline mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold">{progress.username}'s Learning Progress</h1>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-yellow-600">{progress.level}</div>
          <p className="text-gray-600 text-sm mt-1">Current Level</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-green-600">{progress.xp}</div>
          <p className="text-gray-600 text-sm mt-1">Total XP</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-orange-600">{progress.streak}</div>
          <p className="text-gray-600 text-sm mt-1">Day Streak</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4 text-center">
          <div className="text-3xl font-bold text-blue-600">{achievements.length}</div>
          <p className="text-gray-600 text-sm mt-1">Badges Earned</p>
        </div>
      </div>

      {/* Activity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="text-2xl font-bold text-blue-600">{progress.lessonsCompleted}</div>
          <p className="text-gray-700 mt-2">Lessons Completed</p>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <div className="text-2xl font-bold text-purple-600">{progress.quizzesCompleted}</div>
          <p className="text-gray-700 mt-2">Quizzes Completed</p>
        </div>
        <div className="bg-pink-50 border border-pink-200 rounded-lg p-6">
          <div className="text-2xl font-bold text-pink-600">{progress.projectsCreated}</div>
          <p className="text-gray-700 mt-2">Projects Created</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b">
        <button
          onClick={() => setActiveTab('overview')}
          className={`py-2 px-4 font-semibold ${
            activeTab === 'overview' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`py-2 px-4 font-semibold ${
            activeTab === 'achievements' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'
          }`}
        >
          Achievements ({achievements.length})
        </button>
        <button
          onClick={() => setActiveTab('lessons')}
          className={`py-2 px-4 font-semibold ${
            activeTab === 'lessons' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'
          }`}
        >
          Recent Lessons ({lessons.length})
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold mb-4">Learning Summary</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Total Lessons Completed:</span>
              <span className="font-semibold">{progress.lessonsCompleted}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Quizzes Passed:</span>
              <span className="font-semibold">{progress.quizzesCompleted}</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-gray-600">Coding Projects:</span>
              <span className="font-semibold">{progress.projectsCreated}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-600">Current Learning Streak:</span>
              <span className="font-semibold">{progress.streak} days 🔥</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.length === 0 ? (
            <p className="text-gray-600 col-span-2">No achievements yet. Keep learning!</p>
          ) : (
            achievements.map((achievement) => (
              <div key={achievement.id} className="bg-white rounded-lg shadow p-4">
                <div className="text-3xl mb-2">{achievement.iconUrl || '🏆'}</div>
                <h4 className="font-bold">{achievement.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{achievement.description}</p>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'lessons' && (
        <div className="bg-white rounded-lg shadow p-6">
          {lessons.length === 0 ? (
            <p className="text-gray-600">No lessons completed yet</p>
          ) : (
            <div className="space-y-3">
              {lessons.map((lesson) => (
                <div key={lesson.id} className="flex justify-between items-center py-3 border-b">
                  <span className="font-semibold">{lesson.title}</span>
                  <span className="text-sm text-gray-600">
                    {lesson.completedAt ? new Date(lesson.completedAt).toLocaleDateString() : 'In progress'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
