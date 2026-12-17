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

const LOGO_URL = `${import.meta.env.BASE_URL}assets/aistudio/LOGO-KPM_UNIT-26-IAB_65e0c250.png`;
const RENDER_APP_URL = 'https://dashboard-staff-h4bz.onrender.com';
const PROGRAM_APP_URL = 'https://iab-bandarenstek01.github.io/dashboard-pppt2027';

function buildLaunchUrl(baseUrl: string, email: string | null): string {
  const url = new URL(baseUrl);
  if (email) {
    url.searchParams.set('email', email);
    url.searchParams.set('login_hint', email);
  }
  return url.toString();
}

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
  const [logoError, setLogoError] = useState(false);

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
              <span>{isSigningOut ? 'Sedang log keluar...' : 'Log Keluar'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-8">
          <div className="flex flex-col items-center gap-4">
            {!logoError && (
              <div className="flex justify-center w-full">
                <img
                  src={LOGO_URL}
                  alt="Logo Kementerian Pendidikan - Institut Aminuddin Baki"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-28 sm:h-32 w-auto max-w-full object-contain"
                />
              </div>
            )}
            <h1 className="w-full text-center text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              Pelancar Aplikasi
            </h1>
            <p className="sm:hidden text-xs text-slate-600 text-center truncate max-w-full">
              Log masuk sebagai {user.email}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Card 1: Render App */}
          <article className="bg-blue-50 hover:bg-blue-100 border-2 border-blue-200 hover:border-blue-400 rounded-xl shadow-xs p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 text-[#0F294A] shrink-0">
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
                        <span className="text-amber-700">Menghidupkan pelayan...</span>
                      </>
                    )}
                    {serverStatus === 'ready' && (
                      <>
                        <span
                          className="w-2 h-2 rounded-full bg-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-700">Sedia</span>
                      </>
                    )}
                    {serverStatus === 'error' && (
                      <>
                        <span
                          className="w-2 h-2 rounded-full bg-red-600 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-red-700">Tidak dapat dicapai — cuba lagi</span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onRefreshServer}
                    disabled={serverStatus === 'waking'}
                    title="Hidupkan / Segar semula pelayan"
                    aria-label="Hidupkan / Segar semula pelayan"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-blue-200 bg-white text-slate-600 hover:text-slate-900 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${serverStatus === 'waking' ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug text-balance uppercase text-center">
                PORTAL PENGURUSAN MODAL INSAN DAN KEPAKARAN
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify">
                Platform bersepadu untuk mengurus profil, kompetensi, kepakaran, sumbangan dan penglibatan pegawai bagi menyokong pembangunan modal insan serta perancangan strategik organisasi berasaskan data.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-blue-200/80 flex items-center justify-end">
              {serverStatus === 'ready' ? (
                <a
                  href={buildLaunchUrl(RENDER_APP_URL, user.email)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F294A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 ease-out hover:bg-blue-700 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F294A] whitespace-nowrap shrink-0"
                >
                  <span>Lancarkan Aplikasi</span>
                  <ExternalLink
                    className="w-4 h-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Sila tunggu sehingga status pelayan Sedia"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-500 cursor-not-allowed whitespace-nowrap shrink-0"
                >
                  <span>Lancarkan Aplikasi</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </article>

          {/* Card 2: Second App */}
          <article className="bg-yellow-50 hover:bg-yellow-100 border-2 border-yellow-200 hover:border-yellow-400 rounded-xl shadow-xs p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-yellow-100 text-[#0F294A] shrink-0">
                  <FolderKanban className="w-5 h-5" aria-hidden="true" />
                </div>

                <div className="inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0">
                  <span
                    className="w-2 h-2 rounded-full bg-emerald-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-emerald-700">Sedia</span>
                </div>
              </div>

              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug text-balance uppercase text-center">
                PORTAL MAKLUMAT PROGRAM IAB
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed text-justify">
                Platform bersepadu untuk mengurus, menyimpan dan mengakses maklumat program IAB, termasuk perancangan, pelaksanaan, penyertaan, dokumentasi serta analisis program bagi menyokong pemantauan dan penilaian keberkesanan.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-yellow-200/80 flex items-center justify-end">
              <a
                href={buildLaunchUrl(PROGRAM_APP_URL, user.email)}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F294A] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 ease-out hover:bg-amber-600 hover:-translate-y-0.5 hover:scale-[1.03] hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F294A] whitespace-nowrap shrink-0"
              >
                <span>Lancarkan Aplikasi</span>
                <ExternalLink
                  className="w-4 h-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>
        </div>
      </main>
    </div>
  );
}
