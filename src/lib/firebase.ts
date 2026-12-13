import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyCoU84RAje7QkZbcc3hhfQ1_PWbMWx9Zh8',
  authDomain: 'gen-lang-client-0981298587.firebaseapp.com',
  projectId: 'gen-lang-client-0981298587',
  storageBucket: 'gen-lang-client-0981298587.firebasestorage.app',
  messagingSenderId: '925608566552',
  appId: '1:925608566552:web:a6ad8bfd4d52bb2eae886d',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: 'select_account',
});

export function getFirebaseAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-email':
      return 'The email address format is invalid. Please check and try again.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact your administrator.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Incorrect email or password. Please verify your credentials and try again.';
    case 'auth/too-many-requests':
      return 'Too many unsuccessful sign-in attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error detected. Please check your internet connection.';
    case 'auth/popup-closed-by-user':
      return 'Google sign-in popup was closed before completion.';
    case 'auth/popup-blocked':
      return 'Sign-in popup was blocked by your browser. Please allow popups for this site.';
    case 'auth/cancelled-popup-request':
      return 'Sign-in request was cancelled. Please try again.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with this email using a different sign-in method.';
    case 'auth/unauthorized-domain': {
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      return host
        ? `Domain "${host}" is not authorized for Firebase authentication. Add it in Firebase Console → Authentication → Settings → Authorized domains.`
        : 'This domain is not authorized for Firebase authentication. Add it in Firebase Console → Authentication → Settings → Authorized domains.';
    }
    default:
      if (error instanceof Error && error.message) {
        return error.message;
      }
      return 'Authentication failed. Please try again.';
  }
}
