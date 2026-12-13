import React, { useState } from 'react';
import { signOut, User } from 'firebase/auth';
import {
  ExternalLink,
  FolderKanban,
  LogOut,
  RefreshCw,
  Users,
} from 'lucide-react';
import { auth } from '../lib/firebase';

export type ServerStatus = 'waking' | 'ready' | 'error';

interface DashboardViewProps {
  user: User;
  serverStatus: ServerStatus;
  onRefreshServer: () => void;
}

export function DashboardView({
  user,
  serverStatus,
  onRefreshServer,
}: DashboardViewProps) {
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      await signOut(auth);
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <div className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Portal Bersepadu PPPT IAB
          </div>

          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <span
              className="hidden sm:inline-block text-sm text-slate-600 truncate max-w-[260px]"
              title={user.email ?? undefined}
            >
              {user.email}
            </span>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-slate-500" aria-hidden="true" />
              <span>{isSigningOut ? 'Signing Out...' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <p className="text-xs sm:text-sm text-slate-500 mb-1.5">
            Pusat Pembangunan dan Pengurusan Teknologi · Institut Aminuddin Baki
          </p>
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Application Launcher
            </h1>
            <p className="sm:hidden text-xs text-slate-600 truncate">
              Signed in as {user.email}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Render App */}
          <article className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 text-[#0F294A] shrink-0">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div
                    role="status"
                    aria-live="polite"
                    className="inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap"
                  >
                    {serverStatus === 'waking' && (
                      <>
                        <span
                          className="w-2 h-2 rounded-full bg-amber-500 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-amber-700">Waking server...</span>
                      </>
                    )}
                    {serverStatus === 'ready' && (
                      <>
                        <span
                          className="w-2 h-2 rounded-full bg-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-700">Ready</span>
                      </>
                    )}
                    {serverStatus === 'error' && (
                      <>
                        <span
                          className="w-2 h-2 rounded-full bg-red-600 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-red-700">Unavailable — retry</span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onRefreshServer}
                    disabled={serverStatus === 'waking'}
                    title="Wake / Refresh server"
                    aria-label="Wake / Refresh server"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${serverStatus === 'waking' ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug text-balance">
                Portal Pengurusan Modal Insan dan Kepakaran
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Platform bersepadu untuk mengurus profil, kompetensi, kepakaran, sumbangan dan penglibatan pegawai bagi menyokong pembangunan modal insan serta perancangan strategik organisasi berasaskan data.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-400 truncate">
                dashboard-staff-h4bz.onrender.com
              </span>
              <a
                href="https://dashboard-staff-h4bz.onrender.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163863] active:bg-[#0B1F38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F294A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Launch App</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          {/* Card 2: Second App */}
          <article className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100 text-[#0F294A] shrink-0">
                  <FolderKanban className="w-5 h-5" aria-hidden="true" />
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0">
                  <span
                    className="w-2 h-2 rounded-full bg-emerald-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-emerald-700">Ready</span>
                </div>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug text-balance">
                PORTAL MAKLUMAT PROGRAM IAB
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Platform bersepadu untuk mengurus, menyimpan dan mengakses maklumat program IAB, termasuk perancangan, pelaksanaan, penyertaan, dokumentasi serta analisis program bagi menyokong pemantauan dan penilaian keberkesanan.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-400 truncate">
                iab-bandarenstek01.github.io
              </span>
              <a
                href="https://iab-bandarenstek01.github.io/dashboard-pppt2027"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163863] active:bg-[#0B1F38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F294A] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Launch App</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
