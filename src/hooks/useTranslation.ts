import { useCallback } from 'react';

import { translate, type TranslationKey } from '@/core/i18n/i18n';
import { usePreferencesStore } from '@/stores/preferencesStore';

/** const { t } = useTranslation(); t('auth.title') — re-renders on language change. */
export const useTranslation = () => {
  const language = usePreferencesStore(s => s.language);
  const t = useCallback(
    (key: TranslationKey, vars?: Record<string, string | number>) => translate(language, key, vars),
    [language]
  );
  return { t, language };
};
