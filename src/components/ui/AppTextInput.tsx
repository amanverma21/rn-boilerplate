import { forwardRef, useState } from 'react';
import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { makeStyles, useTheme } from '@/theme';

import { AppText } from './AppText';
import { AppView } from './AppView';

export interface IAppTextInputProps extends TextInputProps {
  label?: string;
  error?: string;
}

export const AppTextInput = forwardRef<TextInput, IAppTextInputProps>(
  ({ label, error, style, onFocus, onBlur, ...rest }, ref) => {
    const styles = useStyles();
    const { colors } = useTheme();
    const [focused, setFocused] = useState(false);

    return (
      <AppView gap="xs">
        {label ? (
          <AppText variant="label" color="textSecondary">
            {label}
          </AppText>
        ) : null}
        <TextInput
          ref={ref}
          accessibilityLabel={label}
          placeholderTextColor={colors.textDisabled}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[styles.input, focused && styles.focused, !!error && styles.errored, style]}
          {...rest}
        />
        {error ? (
          <AppText variant="caption" color="error" accessibilityLiveRegion="polite">
            {error}
          </AppText>
        ) : null}
      </AppView>
    );
  }
);
AppTextInput.displayName = 'AppTextInput';

const useStyles = makeStyles(({ colors, spacing, radius, typography }) =>
  StyleSheet.create({
    input: {
      ...typography.body,
      minHeight: 48,
      paddingHorizontal: spacing.md,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      color: colors.textPrimary,
    },
    focused: { borderColor: colors.primary },
    errored: { borderColor: colors.error },
  })
);
