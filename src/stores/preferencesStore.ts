import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { getDeviceLanguage, type Language } from '@/core/i18n/i18n';
import { zustandStorage } from '@/core/storage';

export type ThemePreference = 'system' | 'light' | 'dark';

interface IPreferencesState {
  theme: ThemePreference;
  language: Language;
  notificationsEnabled: boolean;
  setTheme: (theme: ThemePreference) => void;
  setLanguage: (language: Language) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
}

export const usePreferencesStore = create<IPreferencesState>()(
  persist(
    set => ({
      theme: 'system',
      language: getDeviceLanguage(),
      notificationsEnabled: true,
      setTheme: theme => set({ theme }),
      setLanguage: language => set({ language }),
      setNotificationsEnabled: notificationsEnabled => set({ notificationsEnabled }),
    }),
    {
      name: 'preferences',
      version: 1,
      storage: zustandStorage,
      partialize: ({ theme, language, notificationsEnabled }) => ({
        theme,
        language,
        notificationsEnabled,
      }),
    }
  )
);
