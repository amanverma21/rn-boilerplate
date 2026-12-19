import { AppButton, AppScreen, AppText, AppTextInput, AppView } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';

import { useLogin } from '../hooks/useLogin';

/** Presentation only: all state and logic lives in useLogin. */
export const LoginScreen = () => {
  const { t } = useTranslation();
  const { email, password, setEmail, setPassword, errors, submit, isSubmitting, submitError } =
    useLogin();

  return (
    <AppScreen scroll keyboardAware testID="login-screen">
      <AppView flex={1} justify="center" gap="xl">
        <AppView gap="xs">
          <AppText variant="display">{t('auth.title')}</AppText>
          <AppText color="textSecondary">{t('auth.subtitle')}</AppText>
        </AppView>

        <AppView gap="lg">
          <AppTextInput
            label={t('auth.emailLabel')}
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            returnKeyType="next"
            testID="login-email"
          />
          <AppTextInput
            label={t('auth.passwordLabel')}
            value={password}
            onChangeText={setPassword}
            error={errors.password}
            secureTextEntry
            autoComplete="password"
            textContentType="password"
            returnKeyType="go"
            onSubmitEditing={submit}
            testID="login-password"
          />
        </AppView>

        {submitError ? (
          <AppText color="error" accessibilityLiveRegion="polite">
            {submitError}
          </AppText>
        ) : null}

        <AppButton
          title={t('auth.submit')}
          onPress={submit}
          loading={isSubmitting}
          testID="login-submit"
        />
      </AppView>
    </AppScreen>
  );
};
