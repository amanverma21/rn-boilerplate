import { useTranslation } from '@/hooks/useTranslation';

import { AppButton, AppText, AppView } from '../ui';

export interface IApiRequestFailureProps {
  message?: string;
  onRetry?: () => void;
  retryDisabled?: boolean;
}

/** The one shared read-failure state. Never build feature-specific error views. */
export const ApiRequestFailure = ({ message, onRetry, retryDisabled }: IApiRequestFailureProps) => {
  const { t } = useTranslation();
  return (
    <AppView flex={1} center px="xl" gap="lg" accessibilityRole="alert">
      <AppText variant="h3" align="center">
        {message ?? t('common.genericError')}
      </AppText>
      {onRetry ? (
        <AppButton
          title={t('common.retry')}
          variant="secondary"
          fullWidth={false}
          disabled={retryDisabled}
          onPress={onRetry}
        />
      ) : null}
    </AppView>
  );
};
