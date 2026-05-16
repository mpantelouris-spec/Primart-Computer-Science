'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function ParentLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  if (user?.role !== 'parent') {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600">Access denied. Parent role required.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/parent/dashboard" className="font-bold text-xl text-blue-600">
            👨‍👩‍👧‍👦 Parent Dashboard
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/parent/dashboard" className="text-gray-700 hover:text-blue-600">
              Dashboard
            </Link>
            <Link href="/parent/children" className="text-gray-700 hover:text-blue-600">
              My Children
            </Link>
            <button
              onClick={() => {
                logout();
                router.push('/login');
              }}
              className="text-red-600 hover:text-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}
