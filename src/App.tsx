/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { Loader2 } from 'lucide-react';
import { DashboardView, ServerStatus } from './components/DashboardView';
import { LoginView } from './components/LoginView';
import {
  auth,
  isAllowedGoogleEmail,
  isGoogleOnlyUser,
} from './lib/firebase';

const RENDER_HEALTH_URL = 'https://dashboard-staff-h4bz.onrender.com/health';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [unauthorizedEmail, setUnauthorizedEmail] = useState<string | null>(null);
  const [serverStatus, setServerStatus] = useState<ServerStatus>('waking');

  const wakeRenderServer = useCallback(async () => {
    setServerStatus('waking');
    try {
      await fetch(RENDER_HEALTH_URL, {
        mode: 'no-cors',
        cache: 'no-store',
      });
      setServerStatus('ready');
    } catch {
      setServerStatus('error');
    }
  }, []);

  // Pre-warm the Render backend immediately on mount, before login completes
  useEffect(() => {
    void wakeRenderServer();
  }, [wakeRenderServer]);

  // Listen for Firebase authentication state changes and enforce allowed Google domain
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (
        currentUser &&
        isGoogleOnlyUser(currentUser) &&
        !isAllowedGoogleEmail(currentUser.email)
      ) {
        setUnauthorizedEmail(currentUser.email ?? '');
        setUser(null);
        setAuthLoading(false);
        void signOut(auth);
        return;
      }

      setUser(currentUser);
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
          <Loader2 className="w-4 h-4 animate-spin text-[#0F294A]" aria-hidden="true" />
          <span>Memuatkan sesi...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <LoginView
        unauthorizedEmail={unauthorizedEmail}
        onUnauthorizedEmail={(rejectedEmail) => setUnauthorizedEmail(rejectedEmail)}
        onClearUnauthorizedEmail={() => setUnauthorizedEmail(null)}
      />
    );
  }

  return (
    <DashboardView
      user={user}
      serverStatus={serverStatus}
      onRefreshServer={wakeRenderServer}
    />
  );
}
