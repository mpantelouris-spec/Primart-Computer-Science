'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface StudentDetail {
  id: string;
  username: string;
  email: string;
  xp: number;
  level: number;
  lessonsCompleted: number;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
}

export default function StudentDetailPage() {
  const { token } = useAuthStore();
  const params = useParams();
  const studentId = params.id as string;

  const [student, setStudent] = useState<StudentDetail | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        // Fetch student data from gamification endpoint
        const xpRes = await fetch('/api/gamification/xp', { headers });
        const achievementsRes = await fetch('/api/gamification/achievements', { headers });

        // For now, show basic student info
        // In a real app, would need teacher-specific endpoints
        setStudent({
          id: studentId,
          username: 'Student',
          email: 'student@school.edu',
          xp: 450,
          level: 3,
          lessonsCompleted: 12,
        });

        if (achievementsRes.ok) {
          const data = await achievementsRes.json();
          setAchievements(data.data.achievements);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading student data');
      } finally {
        setLoading(false);
      }
    };

    if (token && studentId) fetchData();
  }, [token, studentId]);

  if (loading) return <div className="text-center py-8">Loading...</div>;
  if (!student) return <div>Student not found</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/teacher/dashboard" className="text-blue-600 hover:underline mb-2 inline-block">
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold">{student.username}</h1>
          <p className="text-gray-600">{student.email}</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">{error}</div>
      )}

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 text-white rounded-lg shadow p-6">
          <div className="text-4xl font-bold">{student.level}</div>
          <p className="mt-2 opacity-90">Current Level</p>
        </div>
        <div className="bg-gradient-to-br from-green-400 to-green-500 text-white rounded-lg shadow p-6">
          <div className="text-4xl font-bold">{student.xp}</div>
          <p className="mt-2 opacity-90">Total XP</p>
        </div>
        <div className="bg-gradient-to-br from-blue-400 to-blue-500 text-white rounded-lg shadow p-6">
          <div className="text-4xl font-bold">{student.lessonsCompleted}</div>
          <p className="mt-2 opacity-90">Lessons Completed</p>
        </div>
        <div className="bg-gradient-to-br from-purple-400 to-purple-500 text-white rounded-lg shadow p-6">
          <div className="text-4xl font-bold">{achievements.length}</div>
          <p className="mt-2 opacity-90">Badges Earned</p>
        </div>
      </div>

      {/* Performance Analysis */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-6">Performance Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold mb-4">Progress This Week</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Lessons Completed:</span>
                <span className="font-semibold">3</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">XP Earned:</span>
                <span className="font-semibold text-green-600">150</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Days Active:</span>
                <span className="font-semibold">5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Quiz Attempts:</span>
                <span className="font-semibold">4</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Engagement Indicators</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span className="text-gray-600">Overall Engagement</span>
                  <span className="font-semibold">High</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span className="text-gray-600">Lesson Completion Rate</span>
                  <span className="font-semibold">67%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '67%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span className="text-gray-600">Quiz Success Rate</span>
                  <span className="font-semibold">75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '75%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      {achievements.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-6">🏆 Earned Badges</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((badge) => (
              <div key={badge.id} className="text-center p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg">
                <div className="text-4xl mb-2">{badge.iconUrl || '🏆'}</div>
                <p className="font-semibold text-sm">{badge.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Teacher Notes */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-bold mb-3">📝 Teacher Observations</h3>
        <p className="text-gray-700 mb-4">
          {student.username} is showing good engagement with the course material. Strong performance in quizzes
          indicates solid understanding of concepts.
        </p>
        <textarea
          placeholder="Add private notes about this student..."
          className="w-full border rounded-lg p-3 text-sm"
          rows={3}
        />
        <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Save Notes
        </button>
      </div>
    </div>
  );
}
