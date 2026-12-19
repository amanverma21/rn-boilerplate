import { StyleSheet } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { useTranslation } from '@/hooks/useTranslation';
import { makeStyles } from '@/theme';

import { AppText } from '../ui';

export const OfflineBanner = () => {
  const { isOffline } = useNetworkStatus();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const styles = useStyles();

  if (!isOffline) return null;
  return (
    <Animated.View
      entering={FadeInUp}
      exiting={FadeOutUp}
      style={[styles.banner, { paddingTop: insets.top }]}
      accessibilityLiveRegion="polite"
    >
      <AppText variant="label" color="onPrimary" align="center">
        {t('common.offline')}
      </AppText>
    </Animated.View>
  );
};

const useStyles = makeStyles(({ colors, spacing }) =>
  StyleSheet.create({
    banner: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10,
      paddingBottom: spacing.xs,
      backgroundColor: colors.error,
    },
  })
);
