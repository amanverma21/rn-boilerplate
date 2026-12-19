import { StyleSheet } from 'react-native';

import { makeStyles } from '@/theme';

import { AppPressable } from './AppPressable';
import { AppText } from './AppText';
import { AppView } from './AppView';

export interface ISegmentOption<T extends string> {
  value: T;
  label: string;
}

export interface IAppSegmentedControlProps<T extends string> {
  options: ISegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label?: string;
}

/** Single choice among 2-4 options. */
export function AppSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
}: IAppSegmentedControlProps<T>) {
  const styles = useStyles();
  return (
    <AppView gap="sm">
      {label ? (
        <AppText variant="label" color="textSecondary">
          {label}
        </AppText>
      ) : null}
      <AppView row style={styles.track} accessibilityRole="radiogroup" accessibilityLabel={label}>
        {options.map(option => {
          const selected = option.value === value;
          return (
            <AppPressable
              key={option.value}
              scaleOnPress={false}
              accessibilityRole="radio"
              accessibilityLabel={option.label}
              accessibilityState={{ selected }}
              onPress={() => onChange(option.value)}
              style={[styles.segment, selected && styles.selected]}
            >
              <AppText
                variant="bodyMedium"
                color={selected ? 'onPrimary' : 'textPrimary'}
                numberOfLines={1}
              >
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
    track: {
      padding: spacing.xxs,
      gap: spacing.xxs,
      borderRadius: radius.pill,
      backgroundColor: colors.surfaceMuted,
    },
    segment: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: spacing.sm,
      borderRadius: radius.pill,
    },
    selected: { backgroundColor: colors.primary },
  })
);
