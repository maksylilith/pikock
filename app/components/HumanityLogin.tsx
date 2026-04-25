'use client';

import { HumanityConnect, useHumanity } from '@humanity-org/react-sdk';
import { useVerification, clearVerificationCache } from '@humanity-org/react-sdk';
import { useEffect } from 'react';

function HumanityBiometricStatus() {
  const { verify, result, isLoading } = useVerification();

  useEffect(() => {
    verify('is_human');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isHuman = result?.value === true;

  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-6 w-full max-w-sm">
      {isLoading && (
        <div className="text-center">
          <div className="inline-block w-5 h-5 border-2 border-[var(--color-primary-soft)] border-t-transparent rounded-full animate-spin mb-3"></div>
          <p className="text-gray-400">Checking biometric status...</p>
        </div>
      )}

      {!isLoading && isHuman && (
        <div className="text-center">
          <div className="text-4xl mb-2">✓</div>
          <p className="font-semibold text-green-400">Biometrically verified</p>
          <p className="text-sm text-gray-400 mt-2">Your identity has been verified</p>
        </div>
      )}

      {!isLoading && !isHuman && (
        <div className="text-center">
          <div className="text-4xl mb-2">✗</div>
          <p className="font-semibold text-red-400">Not biometrically verified</p>
          <p className="text-sm text-gray-400 mt-2">Complete verification to unlock features</p>
        </div>
      )}

      {!isLoading && (
        <button
          onClick={() => {
            clearVerificationCache();
            verify('is_human');
          }}
          className="w-full mt-4 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg border border-gray-600 text-sm font-medium transition"
        >
          Re-check Status
        </button>
      )}
    </div>
  );
}

function HumanityLoginContent() {
  const { isAuthenticated, isLoading, logout } = useHumanity();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <p className="text-white">Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-6">
        <div className="max-w-md w-full text-center">
          <h1 className="text-4xl font-bold mb-4">Peacock Hill</h1>
          <p className="text-gray-400 mb-8">
            Connect your Humanity account to verify your identity with biometric authentication.
          </p>

          <div className="mb-8">
            <HumanityConnect
              mode="redirect"
              scopes={['openid', 'identity:read']}
              onError={(err) => console.error('Humanity error:', err)}
            />
          </div>

          <p className="text-xs text-gray-500">
            Sign in with Humanity — same OAuth flow as Google or GitHub, with biometric verification built in.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-6">
      <div className="max-w-md w-full">
        <h1 className="text-4xl font-bold mb-2 text-center">Peacock Hill</h1>
        <p className="text-gray-400 text-center mb-8">Welcome back!</p>

        <HumanityBiometricStatus />

        <button
          onClick={logout}
          className="w-full mt-6 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg border border-gray-600 font-medium transition"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}

export function HumanityLoginComponent() {
  const hasHumanityConfig = Boolean(process.env.NEXT_PUBLIC_HUMANITY_CLIENT_ID);

  if (!hasHumanityConfig) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white px-6">
        <div className="max-w-md w-full text-center">
          <h1 className="text-4xl font-bold mb-4">Peacock Hill</h1>
          <p className="text-gray-400 mb-2">Humanity SDK is not configured.</p>
          <p className="text-sm text-gray-500">Set NEXT_PUBLIC_HUMANITY_CLIENT_ID in your deployment environment.</p>
        </div>
      </div>
    );
  }

  return <HumanityLoginContent />;
}
