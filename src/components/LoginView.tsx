import React, { useEffect, useState } from 'react';
import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  auth,
  getFirebaseAuthErrorMessage,
  googleProvider,
  isAllowedGoogleEmail,
} from '../lib/firebase';

const LOGO_URL = `${import.meta.env.BASE_URL}assets/aistudio/LOGO-KPM_UNIT-26-IAB_65e0c250.png`;

interface LoginViewProps {
  unauthorizedEmail?: string | null;
  onUnauthorizedEmail?: (email: string) => void;
  onClearUnauthorizedEmail?: () => void;
}

export function LoginView({
  unauthorizedEmail = null,
  onUnauthorizedEmail,
  onClearUnauthorizedEmail,
}: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isResettingPassword, setIsResettingPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const isBusy = isSubmitting || isGoogleLoading || isResettingPassword;

  useEffect(() => {
    if (unauthorizedEmail === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClearUnauthorizedEmail?.();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [unauthorizedEmail, onClearUnauthorizedEmail]);

  function clearMessages() {
    setErrorMessage(null);
    setResetMessage(null);
    onClearUnauthorizedEmail?.();
  }

  async function handleEmailSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearMessages();

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setErrorMessage('Sila masukkan alamat e-mel dan kata laluan anda.');
      return;
    }

    setIsSubmitting(true);
    try {
      await signInWithEmailAndPassword(auth, trimmedEmail, password);
    } catch (error) {
      setErrorMessage(getFirebaseAuthErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleSignIn() {
    clearMessages();
    setIsGoogleLoading(true);

    try {
      const credential = await signInWithPopup(auth, googleProvider);
      if (!isAllowedGoogleEmail(credential.user.email)) {
        const rejectedEmail = credential.user.email ?? '';
        await signOut(auth);
        onUnauthorizedEmail?.(rejectedEmail);
      }
    } catch (error) {
      setErrorMessage(getFirebaseAuthErrorMessage(error));
    } finally {
      setIsGoogleLoading(false);
    }
  }

  async function handleForgotPassword() {
    clearMessages();

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage('Sila masukkan alamat e-mel anda sebelum memohon tetapan semula kata laluan.');
      return;
    }

    setIsResettingPassword(true);
    try {
      await sendPasswordResetEmail(auth, trimmedEmail);
      setResetMessage(
        `Pautan tetapan semula kata laluan telah dihantar ke ${trimmedEmail}. Sila semak peti masuk anda.`
      );
    } catch (error) {
      setErrorMessage(getFirebaseAuthErrorMessage(error));
    } finally {
      setIsResettingPassword(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full max-w-[480px] mx-auto">
        <div className="bg-white border border-slate-200 rounded-xl shadow-xs p-6 sm:p-8">
          <div className="mb-6 text-center">
            {!logoError && (
              <div className="mb-5 flex justify-center">
                <img
                  src={LOGO_URL}
                  alt="Logo Kementerian Pendidikan - Institut Aminuddin Baki"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-24 sm:h-28 w-auto object-contain"
                />
              </div>
            )}
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug text-balance text-center">
              LANDING PAGE - APLIKASI BERSEPADU PUSAT PEMBANGUNAN DAN PENGURUSAN TEKNOLOGI (PPPT)
            </h1>
            <p className="mt-2 text-sm text-slate-600 text-center">
              Log masuk menggunakan akaun institusi anda untuk mengakses aplikasi bersepadu PPPT.
            </p>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-800"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMessage}</span>
            </div>
          )}

          {resetMessage && (
            <div
              role="status"
              className="mb-5 flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-sm text-emerald-800"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{resetMessage}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isBusy}
            className="w-full min-h-[42px] inline-flex items-center justify-center gap-2.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 active:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F294A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
          >
            {isGoogleLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-slate-600" aria-hidden="true" />
            ) : (
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
            )}
            <span>{isGoogleLoading ? 'Menghubungkan ke Google...' : 'Teruskan dengan Google'}</span>
          </button>

          <p className="mt-2 text-center text-xs text-slate-500">
            Hanya e-mel berdomain <span className="font-medium text-slate-700">@iab.moe.gov.my</span> dibenarkan.
          </p>

          <div className="hidden" aria-hidden="true">
            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-slate-500">atau</span>
              </div>
            </div>

            <form onSubmit={handleEmailSignIn} className="space-y-4" noValidate>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Alamat E-mel
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isBusy}
                    placeholder="nama@iab.moe.gov.my"
                    className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F294A] focus:ring-2 focus:ring-[#0F294A]/15 disabled:bg-slate-50 disabled:text-slate-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                    Kata Laluan
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={isBusy}
                    className="text-xs font-medium text-[#0F294A] hover:text-[#1E4B85] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] rounded-xs disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isResettingPassword ? 'Menghantar pautan...' : 'Lupa Kata Laluan?'}
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isBusy}
                    placeholder="Masukkan kata laluan anda"
                    className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F294A] focus:ring-2 focus:ring-[#0F294A]/15 disabled:bg-slate-50 disabled:text-slate-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Sembunyikan kata laluan' : 'Tunjukkan kata laluan'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] rounded-xs cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="w-full min-h-[42px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F294A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163863] active:bg-[#0B1F38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F294A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sedang log masuk...</span>
                  </>
                ) : (
                  <span>Log Masuk</span>
                )}
              </button>
            </form>
          </div>
        </div>

        <p className="mt-5 text-center text-xs text-slate-500">
          Pusat Pembangunan dan Pengurusan Teknologi · Institut Aminuddin Baki
        </p>
      </div>

      {unauthorizedEmail !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[1px] p-4"
          onClick={() => onClearUnauthorizedEmail?.()}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="unauthorized-domain-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 sm:p-7 shadow-lg"
          >
            <button
              type="button"
              onClick={() => onClearUnauthorizedEmail?.()}
              aria-label="Tutup"
              className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F294A] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600">
              <ShieldAlert className="w-6 h-6" aria-hidden="true" />
            </div>

            <h2
              id="unauthorized-domain-title"
              className="sr-only"
            >
              Akses Ditolak
            </h2>

            <div className="space-y-3 text-center text-sm text-slate-700 leading-relaxed">
              <p>
                Akses ditolak untuk pengguna:
                <span className="block mt-1 font-bold text-red-600 break-all">
                  {unauthorizedEmail || 'tidak diketahui'}
                </span>
              </p>
              <p>
                Hanya akaun Google dengan domain{' '}
                <span className="font-semibold text-slate-900">@iab.moe.gov.my</span>{' '}
                dibenarkan log masuk.
              </p>
              <p>Harap maklum dan terima kasih.</p>
            </div>

            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => onClearUnauthorizedEmail?.()}
                className="min-h-[40px] inline-flex items-center justify-center rounded-lg bg-[#0F294A] px-6 py-2 text-sm font-semibold text-white hover:bg-[#163863] active:bg-[#0B1F38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F294A] transition-colors whitespace-nowrap cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
