import {
  AppAvatar,
  AppButton,
  AppCard,
  AppListItem,
  AppScreen,
  AppSegmentedControl,
  AppSwitch,
  AppText,
  AppView,
} from '@/components/ui';
import { SUPPORTED_LANGUAGES } from '@/core/i18n/i18n';
import { useTranslation } from '@/hooks/useTranslation';

import { useSettings } from '../hooks/useSettings';

export const SettingsScreen = () => {
  const { t } = useTranslation();
  const {
    user,
    theme,
    language,
    notificationsEnabled,
    onThemeChange,
    onLanguageChange,
    onNotificationsChange,
    onLogout,
    openComponentGallery,
    showDeveloperSection,
    appVersion,
    appEnv,
  } = useSettings();

  return (
    <AppScreen scroll edges={[]} testID="settings-screen">
      <AppView gap="xl">
        {user ? (
          <AppCard row align="center" gap="md">
            <AppAvatar name={user.name} />
            <AppView flex={1}>
              <AppText variant="h3">{user.name}</AppText>
              <AppText variant="caption" color="textSecondary">
                {user.email}
              </AppText>
            </AppView>
          </AppCard>
        ) : null}

        <AppSegmentedControl
          label={t('settings.appearance')}
          value={theme}
          onChange={onThemeChange}
          options={[
            { value: 'system', label: t('settings.themeSystem') },
            { value: 'light', label: t('settings.themeLight') },
            { value: 'dark', label: t('settings.themeDark') },
          ]}
        />
        <AppSegmentedControl
          label={t('settings.language')}
          value={language}
          onChange={onLanguageChange}
          options={SUPPORTED_LANGUAGES.map(l => ({ value: l.code, label: l.label }))}
        />

        <AppView>
          <AppListItem
            title={t('settings.notifications')}
            leftIcon="notifications-outline"
            right={
              <AppSwitch
                value={notificationsEnabled}
                onValueChange={onNotificationsChange}
                accessibilityLabel={t('settings.notifications')}
              />
            }
          />
          {showDeveloperSection ? (
            <AppListItem
              title={t('settings.components')}
              subtitle={t('settings.developer')}
              leftIcon="color-palette-outline"
              onPress={openComponentGallery}
              testID="settings-component-gallery"
            />
          ) : null}
        </AppView>

        <AppButton title={t('settings.logout')} variant="danger" onPress={onLogout} />
        <AppText variant="caption" color="textSecondary" align="center">
          {t('settings.version', { version: appVersion, env: appEnv })}
        </AppText>
      </AppView>
    </AppScreen>
  );
};
