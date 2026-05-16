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

export default function ChildrenListPage() {
  const { token } = useAuthStore();
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState<'xp' | 'level' | 'name'>('name');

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

  const getSortedChildren = () => {
    const sorted = [...children];
    if (sortBy === 'xp') {
      sorted.sort((a, b) => b.xp - a.xp);
    } else if (sortBy === 'level') {
      sorted.sort((a, b) => b.level - a.level);
    } else {
      sorted.sort((a, b) => a.username.localeCompare(b.username));
    }
    return sorted;
  };

  if (loading) return <div className="text-center py-8">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Children</h1>
        <p className="text-gray-700">Track and monitor each child's learning progress</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">{error}</div>
      )}

      {children.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600 mb-4">No children linked to your account</p>
          <p className="text-sm text-gray-500">Contact your school administrator to add your children</p>
        </div>
      ) : (
        <>
          {/* Sort Controls */}
          <div className="bg-white rounded-lg shadow p-4 flex gap-4 items-center">
            <label className="font-semibold">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border rounded-lg px-4 py-2"
            >
              <option value="name">Name (A-Z)</option>
              <option value="xp">XP (Highest)</option>
              <option value="level">Level (Highest)</option>
            </select>
          </div>

          {/* Children Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getSortedChildren().map((child) => (
              <Link
                key={child.id}
                href={`/parent/child/${child.id}`}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden group cursor-pointer"
              >
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                  <h3 className="text-2xl font-bold">{child.username}</h3>
                  <p className="text-blue-100 text-sm">Year {child.yearGroup}</p>
                </div>

                <div className="p-6 space-y-4">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold text-sm">Level Progress</span>
                      <span className="text-sm text-gray-600">Level {child.level}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${Math.min((child.xp % 500) / 5, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-green-50 rounded p-2">
                      <div className="text-xl font-bold text-green-600">{child.xp}</div>
                      <p className="text-xs text-gray-600">XP</p>
                    </div>
                    <div className="bg-yellow-50 rounded p-2">
                      <div className="text-xl font-bold text-yellow-600">{child.level}</div>
                      <p className="text-xs text-gray-600">Level</p>
                    </div>
                    <div className="bg-orange-50 rounded p-2">
                      <div className="text-xl font-bold text-orange-600">{child.streak}</div>
                      <p className="text-xs text-gray-600">Streak</p>
                    </div>
                  </div>

                  {/* View Button */}
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold group-hover:bg-blue-700 transition mt-4">
                    View Details →
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Parent Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-bold mb-3">💡 Parent Tips</h3>
        <ul className="text-sm space-y-2 text-gray-700">
          <li>• Check progress regularly to stay involved in your child's learning</li>
          <li>• Celebrate achievements and earned badges together</li>
          <li>• Encourage daily learning to build and maintain streaks</li>
          <li>• Notice areas where your child might need additional support</li>
          <li>• Talk to teachers if you have questions about progress</li>
        </ul>
      </div>
    </div>
  );
}
