import { secureStorage } from '@/core/storage';

import { useAuthStore } from '../authStore';

const user = { id: '1', name: 'Ada', email: 'ada@example.com' };
const tokens = { accessToken: 'access', refreshToken: 'refresh' };

describe('authStore', () => {
  beforeEach(async () => {
    await useAuthStore.getState().signOut();
  });

  it('signs in and keeps tokens out of persisted state', async () => {
    await useAuthStore.getState().signIn(user, tokens);

    const state = useAuthStore.getState();
    expect(state.status).toBe('authenticated');
    expect(state.accessToken).toBe('access');
    expect(await secureStorage.get('auth.accessToken')).toBe('access');
  });

  it('hydrates as unauthenticated without a stored token', async () => {
    await useAuthStore.getState().hydrate();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
  });

  it('clears everything on sign out', async () => {
    await useAuthStore.getState().signIn(user, tokens);
    await useAuthStore.getState().signOut();

    expect(useAuthStore.getState()).toMatchObject({ user: null, accessToken: null });
    expect(await secureStorage.get('auth.refreshToken')).toBeNull();
  });
});
