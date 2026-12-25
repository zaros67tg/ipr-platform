import { createAuthClient } from 'better-auth/react';

function getBaseURL() {
  const raw = process.env.NEXT_PUBLIC_BETTER_AUTH_URL?.trim();
  if (raw) {
    try {
      return new URL(raw).toString().replace(/\/$/, '');
    } catch {
      // Invalid env value; fall through to safe default
    }
  }
  if (typeof window !== 'undefined') {
    return window.location.origin;
  }
  return 'https://ipr-platform-lemon.vercel.app';
}

export const authClient = createAuthClient({
  baseURL: getBaseURL(),
});

export const { useSession, signIn, signOut } = authClient;
