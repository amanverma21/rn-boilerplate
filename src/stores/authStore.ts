import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { analytics } from '@/core/analytics/analytics';
import { secureStorage, zustandStorage } from '@/core/storage';

const ACCESS_TOKEN_KEY = 'auth.accessToken';
const REFRESH_TOKEN_KEY = 'auth.refreshToken';

export interface IAuthUser {
  id: string;
  name: string;
  email: string;
}

export interface IAuthTokens {
  accessToken: string;
  refreshToken: string;
}

type AuthStatus = 'idle' | 'authenticated' | 'unauthenticated';

interface IAuthState {
  status: AuthStatus;
  user: IAuthUser | null;
  /** In-memory only. Tokens are persisted in SecureStore, never MMKV. */
  accessToken: string | null;
  /** Load tokens from SecureStore at startup. */
  hydrate: () => Promise<void>;
  signIn: (user: IAuthUser, tokens: IAuthTokens) => Promise<void>;
  setTokens: (tokens: IAuthTokens) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<IAuthState>()(
  persist(
    (set, get) => ({
      status: 'idle',
      user: null,
      accessToken: null,

      hydrate: async () => {
        const accessToken = await secureStorage.get(ACCESS_TOKEN_KEY);
        const hasSession = !!accessToken && !!get().user;
        set({
          accessToken: hasSession ? accessToken : null,
          status: hasSession ? 'authenticated' : 'unauthenticated',
        });
      },

      signIn: async (user, tokens) => {
        await get().setTokens(tokens);
        set({ user, status: 'authenticated' });
        analytics.identify(user.id, { email: user.email });
      },

      setTokens: async ({ accessToken, refreshToken }) => {
        await Promise.all([
          secureStorage.set(ACCESS_TOKEN_KEY, accessToken),
          secureStorage.set(REFRESH_TOKEN_KEY, refreshToken),
        ]);
        set({ accessToken });
      },

      signOut: async () => {
        await Promise.all([
          secureStorage.remove(ACCESS_TOKEN_KEY),
          secureStorage.remove(REFRESH_TOKEN_KEY),
        ]);
        set({ user: null, accessToken: null, status: 'unauthenticated' });
        analytics.reset();
      },
    }),
    {
      name: 'auth',
      version: 1,
      storage: zustandStorage,
      // Only the non-sensitive profile is persisted in MMKV.
      partialize: ({ user }) => ({ user }),
    }
  )
);

export const getRefreshToken = () => secureStorage.get(REFRESH_TOKEN_KEY);
