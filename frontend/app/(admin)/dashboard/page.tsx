'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';

interface PlatformStats {
  totalUsers: number;
  studentCount: number;
  teacherCount: number;
  parentCount: number;
  totalXpGenerated: number;
  avgUserLevel: number;
  totalLessonsCompleted: number;
  totalProjectsCreated: number;
  totalClassesCreated: number;
}

interface EngagementMetrics {
  avgXpPerStudent: number;
  avgLessonsPerStudent: number;
  avgProjectsPerStudent: number;
  completionRate: number;
  averageStreak: number;
}

interface UserStats {
  byRole: { role: string; count: number }[];
  recentSignups: number;
  activeToday: number;
}

export default function AdminDashboard() {
  const { token } = useAuthStore();
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [engagement, setEngagement] = useState<EngagementMetrics | null>(null);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        const [statsRes, engagementRes, userStatsRes] = await Promise.all([
          fetch('/api/admin/stats', { headers }),
          fetch('/api/admin/engagement', { headers }),
          fetch('/api/admin/user-stats', { headers }),
        ]);

        if (!statsRes.ok || !engagementRes.ok || !userStatsRes.ok) {
          throw new Error('Failed to fetch admin data');
        }

        const statsData = await statsRes.json();
        const engagementData = await engagementRes.json();
        const userStatsData = await userStatsRes.json();

        setStats(statsData.data);
        setEngagement(engagementData.data);
        setUserStats(userStatsData.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading data');
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchData();
  }, [token]);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">Platform Administration</h1>
        <p className="text-gray-700">System statistics and platform health</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">{error}</div>
      )}

      {/* Key Metrics */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-blue-600">{stats.totalUsers}</div>
            <p className="text-gray-600 mt-2">Total Users</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-green-600">{stats.studentCount}</div>
            <p className="text-gray-600 mt-2">Students</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-3xl font-bold text-purple-600">{stats.teacherCount}</div>
            <p className="text-gray-600 mt-2">Teachers</p>
          </div>
        </div>
      )}

      {/* User Overview */}
      {userStats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <div className="text-2xl font-bold text-yellow-600">{userStats.recentSignups}</div>
            <p className="text-gray-700 mt-2">Signups Today</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="text-2xl font-bold text-green-600">{userStats.activeToday}</div>
            <p className="text-gray-700 mt-2">Active Today</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="text-2xl font-bold text-blue-600">{stats?.parentCount || 0}</div>
            <p className="text-gray-700 mt-2">Parents</p>
          </div>
        </div>
      )}

      {/* Engagement Metrics */}
      {engagement && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-6">Engagement Metrics</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="text-center py-4 border rounded">
              <div className="text-2xl font-bold text-blue-600">{engagement.avgXpPerStudent}</div>
              <p className="text-sm text-gray-600 mt-2">Avg XP/Student</p>
            </div>
            <div className="text-center py-4 border rounded">
              <div className="text-2xl font-bold text-green-600">{engagement.avgLessonsPerStudent}</div>
              <p className="text-sm text-gray-600 mt-2">Avg Lessons/Student</p>
            </div>
            <div className="text-center py-4 border rounded">
              <div className="text-2xl font-bold text-purple-600">{engagement.avgProjectsPerStudent}</div>
              <p className="text-sm text-gray-600 mt-2">Avg Projects/Student</p>
            </div>
            <div className="text-center py-4 border rounded">
              <div className="text-2xl font-bold text-orange-600">{engagement.completionRate}%</div>
              <p className="text-sm text-gray-600 mt-2">Completion Rate</p>
            </div>
            <div className="text-center py-4 border rounded">
              <div className="text-2xl font-bold text-red-600">{engagement.averageStreak}</div>
              <p className="text-sm text-gray-600 mt-2">Avg Streak (days)</p>
            </div>
          </div>
        </div>
      )}

      {/* Platform Activity */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold mb-4">Learning Activity</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Lessons Completed:</span>
                <span className="font-semibold">{stats.totalLessonsCompleted}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Projects Created:</span>
                <span className="font-semibold">{stats.totalProjectsCreated}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Classes Created:</span>
                <span className="font-semibold">{stats.totalClassesCreated}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold mb-4">Platform Growth</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Total XP Generated:</span>
                <span className="font-semibold">{stats.totalXpGenerated}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Average User Level:</span>
                <span className="font-semibold">{stats.avgUserLevel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Users:</span>
                <span className="font-semibold">{stats.totalUsers}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="font-bold mb-4">User Breakdown</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Students:</span>
                <span className="font-semibold">{stats.studentCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Teachers:</span>
                <span className="font-semibold">{stats.teacherCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Parents:</span>
                <span className="font-semibold">{stats.parentCount}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4">Admin Tools</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/users"
            className="border-2 border-gray-300 rounded-lg p-4 text-center hover:border-blue-600 transition"
          >
            <p className="text-2xl mb-2">👥</p>
            <p className="font-bold">Manage Users</p>
            <p className="text-sm text-gray-600 mt-1">View and manage all users</p>
          </Link>
          <Link
            href="/admin/analytics"
            className="border-2 border-gray-300 rounded-lg p-4 text-center hover:border-blue-600 transition"
          >
            <p className="text-2xl mb-2">📊</p>
            <p className="font-bold">Advanced Analytics</p>
            <p className="text-sm text-gray-600 mt-1">Detailed platform insights</p>
          </Link>
          <div className="border-2 border-gray-300 rounded-lg p-4 text-center opacity-50">
            <p className="text-2xl mb-2">🔧</p>
            <p className="font-bold">System Settings</p>
            <p className="text-sm text-gray-600 mt-1">Coming soon</p>
          </div>
        </div>
      </div>
    </div>
  );
}
