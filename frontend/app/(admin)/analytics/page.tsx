'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';

interface TopStudent {
  id: string;
  username: string;
  xp: number;
  level: number;
  lessonsCompleted: number;
}

export default function AdminAnalyticsPage() {
  const { token } = useAuthStore();
  const [topStudents, setTopStudents] = useState<TopStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/admin/top-students?limit=20', {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) throw new Error('Failed to fetch analytics');
        const data = await res.json();
        setTopStudents(data.data.students);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading analytics');
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchData();
  }, [token]);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Advanced Analytics</h1>
        <p className="text-gray-700">Detailed platform insights and top performers</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">{error}</div>
      )}

      {/* Top Students */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-6">🏆 Top Performing Students</h2>
        {topStudents.length === 0 ? (
          <p className="text-gray-600">No student data available</p>
        ) : (
          <div className="space-y-4">
            {topStudents.map((student, index) => (
              <div key={student.id} className="flex items-center gap-4 pb-4 border-b last:border-b-0">
                <div className="text-3xl font-bold text-gray-400 w-10">{index + 1}</div>
                <div className="flex-1">
                  <h3 className="font-bold">{student.username}</h3>
                  <div className="flex gap-6 text-sm text-gray-600 mt-1">
                    <span>⭐ Level {student.level}</span>
                    <span>📊 {student.xp} XP</span>
                    <span>📚 {student.lessonsCompleted} lessons</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-yellow-600">{student.xp}</div>
                  <p className="text-sm text-gray-600">Total XP</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Insights */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-lg font-bold mb-4">📈 Platform Insights</h2>
        <ul className="space-y-2 text-sm">
          <li>• Monitor top performing students to identify strong learners</li>
          <li>• Track engagement through daily active users and signups</li>
          <li>• Use completion rates to identify struggling students needing support</li>
          <li>• Analyze role distribution to understand platform user mix</li>
          <li>• Monitor average progression metrics for overall platform health</li>
        </ul>
      </div>

      {/* Data Metrics Guide */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold mb-4">📊 Key Metrics Explained</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-gray-700">Completion Rate</p>
              <p className="text-gray-600">Percentage of all possible lesson completions achieved</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Average XP/Student</p>
              <p className="text-gray-600">Mean XP earned across all students</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Average Streak</p>
              <p className="text-gray-600">Mean daily learning streak across students</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="font-bold mb-4">👥 User Roles</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="font-semibold text-blue-700">Students</p>
              <p className="text-gray-600">Primary users who complete lessons and earn XP</p>
            </div>
            <div>
              <p className="font-semibold text-purple-700">Teachers</p>
              <p className="text-gray-600">Create classes and track student progress</p>
            </div>
            <div>
              <p className="font-semibold text-green-700">Parents</p>
              <p className="text-gray-600">Monitor their children's learning journey</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
