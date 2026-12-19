import { useEffect, useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';

import { useDebounce } from '@/hooks/useDebounce';
import { makeStyles, useTheme } from '@/theme';

import { AppIcon } from './AppIcon';
import { AppPressable } from './AppPressable';
import { AppView } from './AppView';

export interface IAppSearchBarProps {
  /** Called with the debounced query. */
  onSearch: (query: string) => void;
  placeholder?: string;
  debounceMs?: number;
  autoFocus?: boolean;
  testID?: string;
}

export const AppSearchBar = ({
  onSearch,
  placeholder,
  debounceMs = 300,
  autoFocus,
  testID,
}: IAppSearchBarProps) => {
  const styles = useStyles();
  const { colors } = useTheme();
  const [value, setValue] = useState('');
  const debounced = useDebounce(value.trim(), debounceMs);

  useEffect(() => {
    onSearch(debounced);
    // onSearch identity should not retrigger a search.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <AppView row align="center" gap="sm" style={styles.bar}>
      <AppIcon name="search" size={18} color="textSecondary" />
      <TextInput
        testID={testID}
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        placeholderTextColor={colors.textDisabled}
        autoFocus={autoFocus}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        accessibilityRole="search"
        accessibilityLabel={placeholder ?? 'Search'}
        style={styles.input}
      />
      {value ? (
        <AppPressable onPress={() => setValue('')} accessibilityLabel="Clear search">
          <AppIcon name="close-circle" size={18} color="textSecondary" />
        </AppPressable>
      ) : null}
    </AppView>
  );
};

const useStyles = makeStyles(({ colors, spacing, radius, typography }) =>
  StyleSheet.create({
    bar: {
      minHeight: 44,
      paddingHorizontal: spacing.md,
      borderRadius: radius.pill,
      backgroundColor: colors.surfaceMuted,
    },
    input: { ...typography.body, flex: 1, paddingVertical: spacing.sm, color: colors.textPrimary },
  })
);
