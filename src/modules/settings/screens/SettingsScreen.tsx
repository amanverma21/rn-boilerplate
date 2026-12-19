import { AppButton, AppScreen, AppText, AppView } from '@/components/ui';
import { SUPPORTED_LANGUAGES } from '@/core/i18n/i18n';
import { useTranslation } from '@/hooks/useTranslation';

import { OptionRow } from '../components/optionRow/OptionRow';
import { useSettings } from '../hooks/useSettings';

export const SettingsScreen = () => {
  const { t } = useTranslation();
  const { theme, language, onThemeChange, onLanguageChange, onLogout, appVersion, appEnv } =
    useSettings();

  return (
    <AppScreen scroll edges={[]} testID="settings-screen">
      <AppView gap="xl">
        <OptionRow
          title={t('settings.appearance')}
          selected={theme}
          onSelect={onThemeChange}
          options={[
            { value: 'system', label: t('settings.themeSystem') },
            { value: 'light', label: t('settings.themeLight') },
            { value: 'dark', label: t('settings.themeDark') },
          ]}
        />
        <OptionRow
          title={t('settings.language')}
          selected={language}
          onSelect={onLanguageChange}
          options={SUPPORTED_LANGUAGES.map(l => ({ value: l.code, label: l.label }))}
        />
        <AppButton title={t('settings.logout')} variant="danger" onPress={onLogout} />
        <AppText variant="caption" color="textSecondary" align="center">
          {t('settings.version', { version: appVersion, env: appEnv })}
        </AppText>
      </AppView>
    </AppScreen>
  );
};
