'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  if (user?.role !== 'admin') {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600">Access denied. Admin role required.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/admin/dashboard" className="font-bold text-xl text-red-600">
            ⚙️ Admin Dashboard
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/admin/dashboard" className="text-gray-700 hover:text-red-600">
              Dashboard
            </Link>
            <Link href="/admin/users" className="text-gray-700 hover:text-red-600">
              Users
            </Link>
            <Link href="/admin/analytics" className="text-gray-700 hover:text-red-600">
              Analytics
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
