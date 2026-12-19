import { type ConfigContext, type ExpoConfig } from 'expo/config';

/**
 * Single source of truth for app identity per environment.
 * APP_ENV is set by the yarn scripts and eas.json build profiles.
 */
type AppEnv = 'development' | 'preview' | 'production';

const APP_ENV: AppEnv = (process.env.APP_ENV as AppEnv | undefined) ?? 'development';

// TODO(new-project): replace with your own identifiers.
const BASE = {
  name: 'Boilerplate',
  slug: 'rn-boilerplate',
  scheme: 'rnboilerplate',
  bundleId: 'com.example.boilerplate',
  owner: undefined as string | undefined, // EAS account
  easProjectId: undefined as string | undefined,
};

const VARIANT: Record<AppEnv, { nameSuffix: string; idSuffix: string }> = {
  development: { nameSuffix: ' Dev', idSuffix: '.dev' },
  preview: { nameSuffix: ' Preview', idSuffix: '.preview' },
  production: { nameSuffix: '', idSuffix: '' },
};

const variant = VARIANT[APP_ENV];
const appId = `${BASE.bundleId}${variant.idSuffix}`;

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: `${BASE.name}${variant.nameSuffix}`,
  slug: BASE.slug,
  owner: BASE.owner,
  version: '1.0.0',
  scheme: `${BASE.scheme}${APP_ENV === 'production' ? '' : `-${APP_ENV}`}`,
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  icon: './assets/images/icon.png',
  ios: {
    bundleIdentifier: appId,
    supportsTablet: false,
    config: { usesNonExemptEncryption: false },
  },
  android: {
    package: appId,
    adaptiveIcon: {
      foregroundImage: './assets/images/adaptive-icon.png',
      backgroundColor: '#FFFFFF',
    },
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
  },
  plugins: [
    'expo-font',
    'expo-localization',
    'expo-secure-store',
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash-icon.png',
        imageWidth: 160,
        resizeMode: 'contain',
        backgroundColor: '#FFFFFF',
        dark: { backgroundColor: '#121212' },
      },
    ],
    [
      'expo-build-properties',
      {
        android: {
          enableProguardInReleaseBuilds: true,
          enableShrinkResourcesInReleaseBuilds: true,
        },
        ios: { deploymentTarget: '15.1' },
      },
    ],
  ],
  experiments: { typedRoutes: false },
  runtimeVersion: { policy: 'fingerprint' },
  updates: BASE.easProjectId ? { url: `https://u.expo.dev/${BASE.easProjectId}` } : undefined,
  extra: {
    appEnv: APP_ENV,
    eas: BASE.easProjectId ? { projectId: BASE.easProjectId } : undefined,
  },
});
