'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';

interface Child {
  id: string;
  username: string;
  email: string;
  xp: number;
  level: number;
  streak: number;
  yearGroup: number;
}

export default function ParentDashboard() {
  const { token } = useAuthStore();
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const res = await fetch('/api/parents/children', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to fetch children');
        const data = await res.json();
        setChildren(data.data.children);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading children');
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchChildren();
  }, [token]);

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">Welcome to Parent Dashboard</h1>
        <p className="text-gray-700">Monitor your children's learning progress and achievements</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          {error}
        </div>
      )}

      {children.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600 mb-4">No children linked to your account yet</p>
          <p className="text-sm text-gray-500">Contact your school administrator to add your child</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {children.map((child) => (
            <Link
              key={child.id}
              href={`/parent/child/${child.id}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-4 text-blue-600">{child.username}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Year Group:</span>
                  <span className="font-semibold">Year {child.yearGroup}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Level:</span>
                  <span className="font-semibold text-yellow-600">⭐ Level {child.level}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">XP:</span>
                  <span className="font-semibold text-green-600">{child.xp} XP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Streak:</span>
                  <span className="font-semibold text-orange-600">🔥 {child.streak} days</span>
                </div>
              </div>
              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                View Details →
              </button>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
