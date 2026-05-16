'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import apiClient from '@/lib/api';
import { Class } from '@/types';

export default function TeacherDashboardPage() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [stats, setStats] = useState<{
    totalClasses: number;
    totalStudents: number;
    avgClassSize: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [showNewClass, setShowNewClass] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const response = await apiClient.get('/classes');
        const classData = response.data.data.classes;
        setClasses(classData);

        // Calculate stats
        const totalStudents = classData.reduce((sum: number, c: Class) => sum + (c.student_count || 0), 0);
        setStats({
          totalClasses: classData.length,
          totalStudents,
          avgClassSize: classData.length > 0 ? Math.round(totalStudents / classData.length) : 0,
        });
      } catch (err) {
        console.error('Failed to load classes:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);

    try {
      const response = await apiClient.post('/classes', {
        name: formData.get('name'),
        yearGroup: parseInt(formData.get('yearGroup') as string),
        description: formData.get('description'),
      });

      setClasses([response.data.data.class, ...classes]);
      setShowNewClass(false);
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error('Failed to create class:', err);
    }
  };

  return (
    <ProtectedRoute requiredRole="teacher">
      <div className="p-6 space-y-8">
        {/* Welcome */}
        <div className="bg-gradient-to-r from-primary-500 to-accent-purple text-white rounded-lg p-8 shadow-lg">
          <h1 className="text-4xl font-bold mb-2">Welcome, Teacher! 👨‍🏫</h1>
          <p className="text-blue-100">
            Manage your classes, track student progress, and inspire learning
          </p>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-primary-500">
              <h3 className="text-gray-600 font-semibold mb-2">Classes</h3>
              <p className="text-3xl font-bold text-primary-600">{stats.totalClasses}</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-accent-orange">
              <h3 className="text-gray-600 font-semibold mb-2">Total Students</h3>
              <p className="text-3xl font-bold text-accent-orange">{stats.totalStudents}</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-accent-green">
              <h3 className="text-gray-600 font-semibold mb-2">Avg Class Size</h3>
              <p className="text-3xl font-bold text-accent-green">{stats.avgClassSize}</p>
            </div>
          </div>
        )}

        {/* New Class Button */}
        <button
          onClick={() => setShowNewClass(!showNewClass)}
          className="bg-primary-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-600 transition"
        >
          {showNewClass ? '✕ Cancel' : '+ New Class'}
        </button>

        {/* New Class Form */}
        {showNewClass && (
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary-500">
            <h2 className="text-2xl font-bold mb-4">Create New Class</h2>
            <form onSubmit={handleCreateClass} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Class Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g., Year 3 - Period 2"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Year Group</label>
                <select
                  name="yearGroup"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                >
                  <option value="">Select year group...</option>
                  <option value="3">Year 3</option>
                  <option value="4">Year 4</option>
                  <option value="5">Year 5</option>
                  <option value="6">Year 6</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Description (Optional)</label>
                <textarea
                  name="description"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="bg-success text-white px-6 py-2 rounded-lg font-bold hover:bg-green-600"
              >
                Create Class
              </button>
            </form>
          </div>
        )}

        {/* Classes Grid */}
        <div>
          <h2 className="text-2xl font-bold mb-4">📚 Your Classes</h2>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-200 rounded-lg h-40 animate-pulse" />
              ))}
            </div>
          ) : classes.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
              <p className="text-gray-600 text-lg">No classes yet</p>
              <p className="text-gray-500">Create your first class to get started!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {classes.map((c) => (
                <Link
                  key={c.id}
                  href={`/teacher/classes/${c.id}`}
                  className="group bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition border-l-4 border-primary-500"
                >
                  <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    Year {c.year_group}
                  </span>

                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 my-2">
                    {c.name}
                  </h3>

                  {c.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {c.description}
                    </p>
                  )}

                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      window.location.href = `/teacher/classes/${c.id}`;
                    }}
                    className="text-primary-600 font-semibold text-sm hover:text-primary-700"
                  >
                    Manage Class →
                  </button>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <h3 className="font-bold text-lg mb-4">🔗 Quick Links</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <Link
              href="/teacher/classes"
              className="bg-primary-500 text-white px-4 py-3 rounded-lg hover:bg-primary-600 transition text-center font-semibold"
            >
              View All Classes
            </Link>
            <Link
              href="/teacher/analytics"
              className="bg-accent-orange text-white px-4 py-3 rounded-lg hover:bg-orange-600 transition text-center font-semibold"
            >
              View Analytics
            </Link>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
