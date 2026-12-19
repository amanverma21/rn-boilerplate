import { StyleSheet, View } from 'react-native';

import { makeStyles } from '@/theme';

import { AppIcon } from './AppIcon';
import { AppPressable } from './AppPressable';
import { AppText } from './AppText';

export interface IAppCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  disabled?: boolean;
  testID?: string;
}

export const AppCheckbox = ({ checked, onChange, label, disabled, testID }: IAppCheckboxProps) => {
  const styles = useStyles();
  return (
    <AppPressable
      testID={testID}
      scaleOnPress={false}
      disabled={disabled}
      onPress={() => onChange(!checked)}
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked, disabled }}
      style={[styles.row, disabled && styles.disabled]}
    >
      <View style={[styles.box, checked && styles.boxChecked]}>
        {checked ? <AppIcon name="checkmark" size={14} color="onPrimary" /> : null}
      </View>
      <AppText style={styles.label}>{label}</AppText>
    </AppPressable>
  );
};

const useStyles = makeStyles(({ colors, spacing, radius }) =>
  StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 44 },
    box: {
      width: 22,
      height: 22,
      borderRadius: radius.sm / 2,
      borderWidth: 2,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    boxChecked: { backgroundColor: colors.primary, borderColor: colors.primary },
    label: { flex: 1 },
    disabled: { opacity: 0.5 },
  })
);
