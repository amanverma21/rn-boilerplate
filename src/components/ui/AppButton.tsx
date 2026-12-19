import { ActivityIndicator, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { makeStyles, useTheme } from '@/theme';

import { AppPressable } from './AppPressable';
import { AppText } from './AppText';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface IAppButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/** The only button. Never build custom buttons from AppPressable. */
export const AppButton = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  fullWidth = true,
  style,
  testID,
}: IAppButtonProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const isDisabled = disabled || loading;
  const labelColor =
    variant === 'primary' || variant === 'danger'
      ? 'onPrimary'
      : variant === 'secondary'
        ? 'textPrimary'
        : 'primary';

  return (
    <AppPressable
      testID={testID}
      onPress={onPress}
      disabled={isDisabled}
      haptic
      accessibilityLabel={title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={[
        styles.base,
        styles[variant],
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors[labelColor]} />
      ) : (
        <AppText variant="bodyMedium" color={labelColor}>
          {title}
        </AppText>
      )}
    </AppPressable>
  );
};

const useStyles = makeStyles(({ colors, spacing, radius }) =>
  StyleSheet.create({
    base: {
      minHeight: 48,
      paddingHorizontal: spacing.xl,
      borderRadius: radius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    fullWidth: { alignSelf: 'stretch' },
    primary: { backgroundColor: colors.primary },
    secondary: {
      backgroundColor: colors.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
    },
    ghost: { backgroundColor: 'transparent' },
    danger: { backgroundColor: colors.error },
    disabled: { opacity: 0.5 },
  })
);
