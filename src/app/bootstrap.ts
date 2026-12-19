import { configureHttpClient } from '@/core/api';
import { setupQueryManagers } from '@/core/query/queryClient';
import { refreshSessionAsync } from '@/modules/auth/services/auth.service';
import { useAuthStore } from '@/stores/authStore';

let started = false;

/**
 * One-time startup work, before first render completes. Keep it fast: everything here
 * delays the splash screen. Register analytics/crash providers here.
 */
export const bootstrap = async () => {
  if (started) return;
  started = true;

  configureHttpClient({
    getAccessToken: () => useAuthStore.getState().accessToken,
    refreshSession: refreshSessionAsync,
    onUnauthorized: () => void useAuthStore.getState().signOut(),
  });
  setupQueryManagers();

  await useAuthStore.getState().hydrate();
};
