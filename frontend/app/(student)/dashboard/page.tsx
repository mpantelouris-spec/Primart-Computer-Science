'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { StudentDashboard } from '@/components/dashboard/StudentDashboard';

export default function StudentDashboardPage() {
  return (
    <ProtectedRoute requiredRole="student">
      <div className="p-6">
        <StudentDashboard />
      </div>
    </ProtectedRoute>
  );
}
