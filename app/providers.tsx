// @ts-ignore
'use client';

import React from 'react';
import { HumanityProvider } from '@humanity-org/react-sdk';
import '@humanity-org/react-sdk/styles.css';

interface HumanityProviderWrapperProps {
  children: React.ReactNode;
}

export function HumanityProviderWrapper({ children }: HumanityProviderWrapperProps) {
  const clientId = process.env.NEXT_PUBLIC_HUMANITY_CLIENT_ID;
  const environment = (process.env.NEXT_PUBLIC_HUMANITY_ENVIRONMENT || 'sandbox') as 'production' | 'sandbox';
  const redirectUri = process.env.NEXT_PUBLIC_HUMANITY_REDIRECT_URI || 'http://localhost:3000/auth/callback';

  if (!clientId) {
    console.error('[Humanity SDK] Missing NEXT_PUBLIC_HUMANITY_CLIENT_ID environment variable');
    return <>{children}</>;
  }

  return (
    <HumanityProvider
      clientId={clientId}
      redirectUri={redirectUri}
      environment={environment}
      storage="sessionStorage"
      onError={(error: any) => console.error('[Humanity]', error)}
    >
      {children}
    </HumanityProvider>
  );
}
