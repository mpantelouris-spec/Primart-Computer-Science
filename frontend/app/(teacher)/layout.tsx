'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import useAuth from '@/hooks/useAuth';

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuthStore();
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/teacher/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-purple rounded-lg" />
            <span className="font-bold text-lg hidden sm:inline">Primart</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/teacher/dashboard" className="text-gray-700 hover:text-primary-600">
              Dashboard
            </Link>
            <Link href="/teacher/classes" className="text-gray-700 hover:text-primary-600">
              Classes
            </Link>
            <Link href="/teacher/students" className="text-gray-700 hover:text-primary-600">
              Students
            </Link>
            <Link href="/teacher/analytics" className="text-gray-700 hover:text-primary-600">
              Analytics
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 hidden sm:inline">
              {user?.username}
            </span>
            <button
              onClick={() => logout()}
              className="text-red-600 hover:text-red-700 font-semibold text-sm"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto">{children}</main>
    </div>
  );
}
