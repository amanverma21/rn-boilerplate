import Constants from 'expo-constants';

export type AppEnv = 'development' | 'preview' | 'production';

const appEnv = (Constants.expoConfig?.extra?.appEnv as AppEnv | undefined) ?? 'development';

// EXPO_PUBLIC_* vars are inlined at build time; must be referenced statically.
const API_URLS: Record<AppEnv, string | undefined> = {
  development: process.env.EXPO_PUBLIC_API_URL_DEVELOPMENT,
  preview: process.env.EXPO_PUBLIC_API_URL_PREVIEW,
  production: process.env.EXPO_PUBLIC_API_URL_PRODUCTION,
};

/** Public demo API used until a real backend is configured in .env.local. */
const DEMO_API_URL = 'https://jsonplaceholder.typicode.com';

const apiUrl = API_URLS[appEnv] ?? DEMO_API_URL;

export const env = {
  appEnv,
  isDev: appEnv === 'development',
  isProd: appEnv === 'production',
  apiUrl,
  /** Auth is mocked while pointing at the demo API. */
  useMockAuth: apiUrl === DEMO_API_URL,
  appVersion: Constants.expoConfig?.version ?? '0.0.0',
  requestTimeoutMs: 15_000,
} as const;
