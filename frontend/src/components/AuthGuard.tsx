"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      if (!isAuthenticated && pathname !== '/login') {
        router.push('/login');
      }
    }
  }, [isAuthenticated, pathname, router, mounted]);

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return <div className="min-h-screen bg-slate-950"></div>;
  }

  // If not authenticated and not on login page, render nothing while redirecting
  if (!isAuthenticated && pathname !== '/login') {
    return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">Redirecting...</div>;
  }

  return <>{children}</>;
}
