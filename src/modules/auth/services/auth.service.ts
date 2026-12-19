import { env } from '@/config/env';
import { http } from '@/core/api';
import { getRefreshToken, useAuthStore, type IAuthTokens } from '@/stores/authStore';

import { type ILoginRequest, type ILoginResponse } from '../models/auth.interface';

const mockLogin = async ({ email }: ILoginRequest): Promise<ILoginResponse> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  const name = email.split('@')[0] ?? 'there';
  return {
    user: { id: 'demo-user', name, email },
    tokens: { accessToken: `demo-access-${Date.now()}`, refreshToken: 'demo-refresh' },
  };
};

export const loginAsync = (body: ILoginRequest): Promise<ILoginResponse> =>
  env.useMockAuth
    ? mockLogin(body)
    : http.post<ILoginResponse>('/auth/login', body, { skipAuth: true });

export const logoutAsync = async (): Promise<void> => {
  if (env.useMockAuth) return;
  // Best effort: local sign-out must succeed even if the server call fails.
  await http.post('/auth/logout').catch(() => undefined);
};

/** Used by httpClient on 401. Returns true when new tokens were stored. */
export const refreshSessionAsync = async (): Promise<boolean> => {
  const refreshToken = await getRefreshToken();
  if (!refreshToken || env.useMockAuth) return false;
  const tokens = await http.post<IAuthTokens>(
    '/auth/refresh',
    { refreshToken },
    { skipAuth: true }
  );
  await useAuthStore.getState().setTokens(tokens);
  return true;
};
