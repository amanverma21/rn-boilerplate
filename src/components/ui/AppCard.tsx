import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

import { makeStyles } from '@/theme';

import { AppPressable } from './AppPressable';
import { AppView, type IAppViewProps } from './AppView';

export interface IAppCardProps extends IAppViewProps {
  onPress?: () => void;
  elevated?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** Surface container. Sizes to content (padding + gap), never a fixed height. */
export const AppCard = ({
  onPress,
  elevated = false,
  style,
  children,
  accessibilityLabel,
  ...rest
}: IAppCardProps) => {
  const styles = useStyles();
  const cardStyle = [styles.card, elevated && styles.elevated, style];

  if (onPress) {
    return (
      <AppPressable onPress={onPress} style={cardStyle} accessibilityLabel={accessibilityLabel}>
        {children}
      </AppPressable>
    );
  }
  return (
    <AppView style={cardStyle} accessibilityLabel={accessibilityLabel} {...rest}>
      {children}
    </AppView>
  );
};

const useStyles = makeStyles(({ colors, spacing, radius, dark }) =>
  StyleSheet.create({
    card: {
      gap: spacing.sm,
      padding: spacing.lg,
      borderRadius: radius.lg,
      backgroundColor: colors.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: colors.border,
    },
    elevated: dark
      ? {}
      : {
          borderWidth: 0,
          backgroundColor: colors.background,
          shadowColor: colors.shadow,
          shadowOpacity: 0.08,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
          elevation: 3,
        },
  })
);
