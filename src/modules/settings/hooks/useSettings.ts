import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

import { env } from '@/config/env';
import { analytics } from '@/core/analytics/analytics';
import { EVENTS } from '@/core/analytics/events';
import { type Language } from '@/core/i18n/i18n';
import { AuthAnalytics } from '@/modules/auth/analytics/AuthAnalytics';
import { logoutAsync } from '@/modules/auth/services/auth.service';
import { useAuthStore } from '@/stores/authStore';
import { usePreferencesStore, type ThemePreference } from '@/stores/preferencesStore';

export const useSettings = () => {
  const queryClient = useQueryClient();
  const signOut = useAuthStore(s => s.signOut);
  const { theme, language, setTheme, setLanguage } = usePreferencesStore();

  const onThemeChange = useCallback(
    (value: ThemePreference) => {
      setTheme(value);
      analytics.track(EVENTS.settings.THEME_CHANGED, { theme: value });
    },
    [setTheme]
  );

  const onLanguageChange = useCallback(
    (value: Language) => {
      setLanguage(value);
      analytics.track(EVENTS.settings.LANGUAGE_CHANGED, { language: value });
    },
    [setLanguage]
  );

  const onLogout = useCallback(async () => {
    await logoutAsync();
    AuthAnalytics.loggedOut();
    await signOut();
    // Never leak one user's cached data to the next.
    queryClient.clear();
  }, [queryClient, signOut]);

  return {
    theme,
    language,
    onThemeChange,
    onLanguageChange,
    onLogout,
    appVersion: env.appVersion,
    appEnv: env.appEnv,
  };
};
