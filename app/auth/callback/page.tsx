'use client';

import { useHumanity } from '@humanity-org/react-sdk';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

function CallbackContent() {
  const { isAuthenticated, isLoading } = useHumanity();
  const router = useRouter();

  useEffect(() => {
    // Once authentication is complete and successful, redirect to home
    if (!isLoading && isAuthenticated) {
      router.replace('/');
    }
  }, [isAuthenticated, isLoading, router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black text-white">
      <div className="text-center">
        <div className="mb-6">
          <div className="w-12 h-12 border-4 border-[var(--color-primary-soft)] border-t-transparent rounded-full animate-spin mx-auto"></div>
        </div>
        <h1 className="text-2xl font-bold mb-2">Completing sign-in...</h1>
        <p className="text-gray-400">You'll be redirected shortly</p>
      </div>
    </div>
  );
}

export default function CallbackPage() {
  const hasHumanityConfig = Boolean(process.env.NEXT_PUBLIC_HUMANITY_CLIENT_ID);

  if (!hasHumanityConfig) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black text-white">
        <div className="text-center max-w-md px-6">
          <h1 className="text-2xl font-bold mb-2">Humanity SDK not configured</h1>
          <p className="text-gray-400">Set NEXT_PUBLIC_HUMANITY_CLIENT_ID in your environment to enable authentication.</p>
        </div>
      </div>
    );
  }

  return <CallbackContent />;
}
