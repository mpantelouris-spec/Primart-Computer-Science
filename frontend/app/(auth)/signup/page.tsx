'use client';

import { SignupForm } from '@/components/auth/SignupForm';
import { useSearchParams } from 'next/navigation';

export default function SignupPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') as any || 'student';

  return <SignupForm defaultRole={role} />;
}
