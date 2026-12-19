import { StyleSheet } from 'react-native';

import { makeStyles } from '@/theme';

import { AppIcon, type IconName } from './AppIcon';
import { AppPressable } from './AppPressable';
import { AppText } from './AppText';

export interface IAppChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: IconName;
  disabled?: boolean;
  testID?: string;
}

/** Filter / choice chip. */
export const AppChip = ({
  label,
  selected = false,
  onPress,
  icon,
  disabled,
  testID,
}: IAppChipProps) => {
  const styles = useStyles();
  return (
    <AppPressable
      testID={testID}
      onPress={onPress}
      disabled={disabled || !onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      style={[styles.chip, selected && styles.selected, disabled && styles.disabled]}
    >
      {icon ? (
        <AppIcon name={icon} size={16} color={selected ? 'onPrimary' : 'textPrimary'} />
      ) : null}
      <AppText variant="label" color={selected ? 'onPrimary' : 'textPrimary'}>
        {label}
      </AppText>
    </AppPressable>
  );
};

const useStyles = makeStyles(({ colors, spacing, radius }) =>
  StyleSheet.create({
    chip: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      gap: spacing.xs,
      minHeight: 32,
      paddingHorizontal: spacing.md,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    selected: { backgroundColor: colors.primary, borderColor: colors.primary },
    disabled: { opacity: 0.5 },
  })
);
