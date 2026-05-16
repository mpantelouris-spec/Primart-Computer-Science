'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';

interface Lesson {
  id: string;
  title: string;
  topic: string;
  week: number;
  completed?: boolean;
}

export default function LessonsPage() {
  const { token } = useAuthStore();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [sortBy, setSortBy] = useState<'week' | 'title'>('week');

  const topics = ['Variables', 'Data Types', 'Strings', 'Conditionals', 'Loops', 'Functions', 'Data Structures', 'Problem-Solving', 'Projects', 'Best Practices', 'Advanced'];

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const res = await fetch('/api/lessons?yearGroup=3', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error('Failed to fetch lessons');
        const data = await res.json();
        setLessons(data.data.lessons);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading lessons');
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchLessons();
  }, [token]);

  const getFilteredLessons = () => {
    let filtered = lessons;

    if (searchTerm) {
      filtered = filtered.filter((l) => l.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }

    if (selectedTopic) {
      filtered = filtered.filter((l) => l.topic === selectedTopic);
    }

    if (sortBy === 'title') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      filtered.sort((a, b) => a.week - b.week);
    }

    return filtered;
  };

  if (loading) return <div className="text-center py-8">Loading lessons...</div>;

  const filteredLessons = getFilteredLessons();
  const completedCount = lessons.filter((l) => l.completed).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg p-6">
        <h1 className="text-3xl font-bold mb-2">📚 Lesson Library</h1>
        <p className="text-blue-100">
          Completed: {completedCount} / {lessons.length} lessons
        </p>
        <div className="mt-4 w-full bg-blue-500 rounded-full h-3">
          <div
            className="bg-yellow-400 h-3 rounded-full transition-all"
            style={{ width: `${(completedCount / lessons.length) * 100}%` }}
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">{error}</div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block font-semibold mb-2">Search Lessons</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Find a lesson..."
              className="w-full border rounded-lg px-4 py-2"
            />
          </div>

          {/* Topic Filter */}
          <div>
            <label className="block font-semibold mb-2">Filter by Topic</label>
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">All Topics</option>
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label className="block font-semibold mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="week">Week (Order)</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lessons Grid */}
      {filteredLessons.length === 0 ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600">No lessons match your search</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/student/lesson/${lesson.id}`}
              className="bg-white border-2 border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-lg transition cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-lg group-hover:text-blue-600">{lesson.title}</h3>
                  <p className="text-sm text-gray-600">Week {lesson.week}</p>
                </div>
                {lesson.completed && <span className="text-2xl">✅</span>}
              </div>

              <div className="flex gap-2 mb-4">
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{lesson.topic}</span>
              </div>

              <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold group-hover:bg-blue-700 transition">
                {lesson.completed ? 'Review Lesson' : 'Start Lesson'} →
              </button>
            </Link>
          ))}
        </div>
      )}

      {/* Learning Tips */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
        <h3 className="font-bold mb-3">🎯 Learning Tips</h3>
        <ul className="text-sm space-y-2 text-gray-700">
          <li>• Start with earlier weeks if you're new to programming</li>
          <li>• Complete the quiz after each lesson to earn XP</li>
          <li>• Build projects to practice what you''ve learned</li>
          <li>• Try challenges in different topics to broaden your skills</li>
          <li>• Review lessons you''ve completed to reinforce learning</li>
        </ul>
      </div>
    </div>
  );
}
