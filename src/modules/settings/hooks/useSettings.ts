import { useNavigation } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

import { dialog } from '@/components/feedback';
import { env } from '@/config/env';
import { analytics } from '@/core/analytics/analytics';
import { EVENTS } from '@/core/analytics/events';
import { type Language } from '@/core/i18n/i18n';
import { useTranslation } from '@/hooks/useTranslation';
import { AuthAnalytics } from '@/modules/auth/analytics/AuthAnalytics';
import { logoutAsync } from '@/modules/auth/services/auth.service';
import { Routes } from '@/navigation/types';
import { useAuthStore } from '@/stores/authStore';
import { usePreferencesStore, type ThemePreference } from '@/stores/preferencesStore';

export const useSettings = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const queryClient = useQueryClient();
  const signOut = useAuthStore(s => s.signOut);
  const user = useAuthStore(s => s.user);
  const { theme, language, notificationsEnabled, setTheme, setLanguage, setNotificationsEnabled } =
    usePreferencesStore();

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
    const confirmed = await dialog.confirm({
      title: t('settings.logoutConfirmTitle'),
      message: t('settings.logoutConfirmMessage'),
      confirmLabel: t('settings.logout'),
      destructive: true,
    });
    if (!confirmed) return;
    await logoutAsync();
    AuthAnalytics.loggedOut();
    await signOut();
    // Never leak one user's cached data to the next.
    queryClient.clear();
  }, [queryClient, signOut, t]);

  const openComponentGallery = useCallback(
    () => navigation.navigate(Routes.ComponentGallery),
    [navigation]
  );

  return {
    user,
    theme,
    language,
    notificationsEnabled,
    onThemeChange,
    onLanguageChange,
    onNotificationsChange: setNotificationsEnabled,
    onLogout,
    openComponentGallery,
    showDeveloperSection: !env.isProd,
    appVersion: env.appVersion,
    appEnv: env.appEnv,
  };
};
