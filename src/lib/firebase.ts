import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, User } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCoU84RAje7QkZbcc3hhfQ1_PWbMWx9Zh8',
  authDomain: 'gen-lang-client-0981298587.firebaseapp.com',
  projectId: 'gen-lang-client-0981298587',
  storageBucket: 'gen-lang-client-0981298587.firebasestorage.app',
  messagingSenderId: '925608566552',
  appId: '1:925608566552:web:a6ad8bfd4d52bb2eae886d',
};

export const ALLOWED_GOOGLE_DOMAINS = ['iab.moe.gov.my'] as const;
export const ALLOWED_GOOGLE_EMAILS = ['iab-1248@moe-dl.edu.my'] as const;

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export function isAllowedGoogleEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  if (ALLOWED_GOOGLE_EMAILS.some((allowed) => normalized === allowed.toLowerCase())) {
    return true;
  }
  const atIndex = normalized.lastIndexOf('@');
  if (atIndex === -1) return false;
  const domain = normalized.slice(atIndex + 1);
  return ALLOWED_GOOGLE_DOMAINS.some((allowed) => domain === allowed.toLowerCase());
}

export function isGoogleOnlyUser(user: User): boolean {
  const hasGoogle = user.providerData.some((p) => p.providerId === 'google.com');
  const hasPassword = user.providerData.some((p) => p.providerId === 'password');
  return hasGoogle && !hasPassword;
}

export function getUnauthorizedGoogleDomainMessage(email: string | null | undefined): string {
  const allowedList = ALLOWED_GOOGLE_DOMAINS.map((d) => `@${d}`).join(', ');
  if (email) {
    return `Akses ditolak untuk ${email}. Hanya akaun Google dengan domain ${allowedList} dibenarkan log masuk.`;
  }
  return `Akses ditolak. Hanya akaun Google dengan domain ${allowedList} dibenarkan log masuk.`;
}

export function getFirebaseAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-email':
      return 'Format alamat e-mel tidak sah. Sila semak dan cuba lagi.';
    case 'auth/user-disabled':
      return 'Akaun ini telah dinyahaktifkan. Sila hubungi pentadbir anda.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-mel atau kata laluan tidak tepat. Sila semak kelayakan anda dan cuba lagi.';
    case 'auth/too-many-requests':
      return 'Terlalu banyak percubaan log masuk yang gagal. Sila tunggu sebentar dan cuba lagi.';
    case 'auth/network-request-failed':
      return 'Ralat rangkaian dikesan. Sila semak sambungan internet anda.';
    case 'auth/popup-closed-by-user':
      return 'Tetingkap log masuk Google telah ditutup sebelum selesai.';
    case 'auth/popup-blocked':
      return 'Tetingkap log masuk disekat oleh pelayar anda. Sila benarkan pop-up untuk laman ini.';
    case 'auth/cancelled-popup-request':
      return 'Permintaan log masuk telah dibatalkan. Sila cuba lagi.';
    case 'auth/account-exists-with-different-credential':
      return 'Akaun dengan e-mel ini sudah wujud menggunakan kaedah log masuk yang berbeza.';
    case 'auth/unauthorized-domain': {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      return host
        ? `Domain "${host}" tidak dibenarkan untuk pengesahan Firebase. Sila tambahkannya di Firebase Console → Authentication → Settings → Authorized domains.`
        : 'Domain ini tidak dibenarkan untuk pengesahan Firebase. Sila tambahkannya di Firebase Console → Authentication → Settings → Authorized domains.';
    }
    default:
      if (error instanceof Error && error.message) {
        return error.message;
      }
      return 'Pengesahan gagal. Sila cuba lagi.';
  }
}
