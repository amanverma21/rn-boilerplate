import { StyleSheet } from 'react-native';

import { AppPressable, AppText, AppView } from '@/components/ui';
import { makeStyles } from '@/theme';

export interface IOption<T extends string> {
  value: T;
  label: string;
}

interface IOptionRowProps<T extends string> {
  title: string;
  options: IOption<T>[];
  selected: T;
  onSelect: (value: T) => void;
}

/** Segmented single-choice control. */
export function OptionRow<T extends string>({
  title,
  options,
  selected,
  onSelect,
}: IOptionRowProps<T>) {
  const styles = useStyles();
  return (
    <AppView gap="sm">
      <AppText variant="label" color="textSecondary">
        {title}
      </AppText>
      <AppView row gap="sm" accessibilityRole="radiogroup">
        {options.map(option => {
          const isSelected = option.value === selected;
          return (
            <AppPressable
              key={option.value}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              onPress={() => onSelect(option.value)}
              style={[styles.chip, isSelected && styles.chipSelected]}
            >
              <AppText variant="bodyMedium" color={isSelected ? 'onPrimary' : 'textPrimary'}>
                {option.label}
              </AppText>
            </AppPressable>
          );
        })}
      </AppView>
    </AppView>
  );
}

const useStyles = makeStyles(({ colors, spacing, radius }) =>
  StyleSheet.create({
    chip: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: spacing.sm,
      borderRadius: radius.pill,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    chipSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  })
);
