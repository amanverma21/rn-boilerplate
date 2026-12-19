import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';

/** Inline spinner for button-level or section-level pending actions. Not for page loads: use a skeleton. */
export const AppLoader = ({ size = 'small' }: { size?: 'small' | 'large' }) => {
  const { colors } = useTheme();
  return <ActivityIndicator size={size} color={colors.primary} accessibilityLabel="Loading" />;
};

/** Blocking overlay for short, must-not-interrupt actions (e.g. submitting a payment). */
export const LoadingOverlay = ({ visible, message }: { visible: boolean; message?: string }) => {
  const { colors } = useTheme();
  return (
    <Modal transparent visible={visible} animationType="fade" statusBarTranslucent>
      <View
        style={[styles.backdrop, { backgroundColor: colors.backdrop }]}
        accessibilityViewIsModal
      >
        <View style={[styles.box, { backgroundColor: colors.background }]}>
          <AppLoader size="large" />
          {message ? <AppText align="center">{message}</AppText> : null}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: { minWidth: 140, alignItems: 'center', gap: 12, padding: 24, borderRadius: 16 },
});
