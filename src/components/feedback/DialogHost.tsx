import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { useTranslation } from '@/hooks/useTranslation';
import { makeStyles } from '@/theme';

import { AppButton } from '../ui/AppButton';
import { AppText } from '../ui/AppText';

import { useDialogStore } from './dialogStore';

/** Mounted once at the root. Use `dialog.confirm(...)`. */
export const DialogHost = () => {
  const styles = useStyles();
  const { t } = useTranslation();
  const current = useDialogStore(s => s.current);
  const close = useDialogStore(s => s.close);

  return (
    <Modal
      transparent
      visible={!!current}
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => close(false)}
    >
      <Pressable style={styles.backdrop} onPress={() => close(false)} accessible={false}>
        <Pressable style={styles.card} accessibilityViewIsModal accessibilityRole="alert">
          <AppText variant="h2">{current?.title}</AppText>
          {current?.message ? <AppText color="textSecondary">{current.message}</AppText> : null}
          <View style={styles.actions}>
            <AppButton
              title={current?.cancelLabel ?? t('common.cancel')}
              variant="ghost"
              fullWidth={false}
              onPress={() => close(false)}
              testID="dialog-cancel"
            />
            <AppButton
              title={current?.confirmLabel ?? t('common.confirm')}
              variant={current?.destructive ? 'danger' : 'primary'}
              fullWidth={false}
              onPress={() => close(true)}
              testID="dialog-confirm"
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const useStyles = makeStyles(({ colors, spacing, radius }) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      justifyContent: 'center',
      padding: spacing.xl,
      backgroundColor: colors.backdrop,
    },
    card: {
      gap: spacing.md,
      padding: spacing.xl,
      borderRadius: radius.xl,
      backgroundColor: colors.background,
    },
    actions: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      gap: spacing.sm,
      marginTop: spacing.sm,
    },
  })
);
