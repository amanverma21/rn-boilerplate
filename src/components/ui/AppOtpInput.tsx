import { useRef } from 'react';
import { Pressable, StyleSheet, TextInput } from 'react-native';

import { makeStyles } from '@/theme';

import { AppText } from './AppText';
import { AppView } from './AppView';

export interface IAppOtpInputProps {
  value: string;
  onChange: (value: string) => void;
  /** Fires once all digits are entered. */
  onComplete?: (value: string) => void;
  length?: number;
  error?: boolean;
  autoFocus?: boolean;
  testID?: string;
}

/**
 * One hidden input drawn as boxes: paste and SMS autofill (iOS one-time-code / Android sms-otp)
 * work out of the box, unlike one-input-per-digit implementations.
 */
export const AppOtpInput = ({
  value,
  onChange,
  onComplete,
  length = 6,
  error = false,
  autoFocus = true,
  testID,
}: IAppOtpInputProps) => {
  const styles = useStyles();
  const inputRef = useRef<TextInput>(null);

  const handleChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, length);
    onChange(digits);
    if (digits.length === length) onComplete?.(digits);
  };

  return (
    <Pressable onPress={() => inputRef.current?.focus()} accessible={false}>
      <AppView row gap="sm" justify="center">
        {Array.from({ length }, (_, i) => {
          const active = i === Math.min(value.length, length - 1);
          return (
            <AppView
              key={i}
              center
              style={[styles.box, active && styles.active, error && styles.error]}
            >
              <AppText variant="h2">{value[i] ?? ''}</AppText>
            </AppView>
          );
        })}
      </AppView>
      <TextInput
        ref={inputRef}
        testID={testID}
        value={value}
        onChangeText={handleChange}
        maxLength={length}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        autoFocus={autoFocus}
        accessibilityLabel={`${length}-digit code`}
        style={styles.hidden}
      />
    </Pressable>
  );
};

const useStyles = makeStyles(({ colors, radius }) =>
  StyleSheet.create({
    box: {
      width: 46,
      height: 54,
      borderRadius: radius.md,
      borderWidth: 1.5,
      borderColor: colors.border,
      backgroundColor: colors.surface,
    },
    active: { borderColor: colors.primary },
    error: { borderColor: colors.error },
    hidden: { position: 'absolute', opacity: 0, width: 1, height: 1 },
  })
);
