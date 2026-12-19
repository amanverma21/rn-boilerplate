import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp, LinearTransition } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { makeStyles, useTheme } from '@/theme';

import { AppIcon, type IconName } from '../ui/AppIcon';
import { AppPressable } from '../ui/AppPressable';
import { AppText } from '../ui/AppText';

import { useToastStore, type IToast, type ToastType } from './toastStore';

const ICONS: Record<ToastType, IconName> = {
  success: 'checkmark-circle',
  error: 'alert-circle',
  info: 'information-circle',
};

const ToastItem = ({ item }: { item: IToast }) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const dismiss = useToastStore(s => s.dismiss);

  useEffect(() => {
    const timer = setTimeout(() => dismiss(item.id), item.durationMs);
    return () => clearTimeout(timer);
  }, [dismiss, item.durationMs, item.id]);

  const accent =
    item.type === 'success' ? colors.success : item.type === 'error' ? colors.error : colors.info;

  return (
    <Animated.View entering={FadeInUp} exiting={FadeOutUp} layout={LinearTransition}>
      <AppPressable
        onPress={() => dismiss(item.id)}
        accessibilityRole="alert"
        accessibilityLabel={item.message}
        accessibilityHint="Tap to dismiss"
        style={[styles.toast, { borderLeftColor: accent }]}
      >
        <AppIcon name={ICONS[item.type]} color={item.type === 'info' ? 'info' : item.type} />
        <AppText style={styles.message}>{item.message}</AppText>
      </AppPressable>
    </Animated.View>
  );
};

/** Mounted once at the root. Use `toast.success(...)` etc. to show messages. */
export const ToastHost = () => {
  const queue = useToastStore(s => s.queue);
  const insets = useSafeAreaInsets();
  const styles = useStyles();
  if (!queue.length) return null;
  return (
    <View pointerEvents="box-none" style={[styles.host, { top: insets.top + 8 }]}>
      {queue.map(item => (
        <ToastItem key={item.id} item={item} />
      ))}
    </View>
  );
};

const useStyles = makeStyles(({ colors, spacing, radius }) =>
  StyleSheet.create({
    host: {
      position: 'absolute',
      left: spacing.lg,
      right: spacing.lg,
      gap: spacing.sm,
      zIndex: 100,
    },
    toast: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
      padding: spacing.md,
      borderRadius: radius.md,
      borderLeftWidth: 4,
      backgroundColor: colors.surface,
      shadowColor: colors.shadow,
      shadowOpacity: 0.12,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
      elevation: 4,
    },
    message: { flex: 1 },
  })
);
