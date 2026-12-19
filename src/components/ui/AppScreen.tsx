import { StatusBar } from 'expo-status-bar';
import { type PropsWithChildren, type ReactElement } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  type RefreshControlProps,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { makeStyles, useTheme } from '@/theme';

export interface IAppScreenProps extends PropsWithChildren {
  scroll?: boolean;
  /** Screens under a native header / tab bar usually only need the bottom or no edge. */
  edges?: Edge[];
  padded?: boolean;
  keyboardAware?: boolean;
  refreshControl?: ReactElement<RefreshControlProps>;
  testID?: string;
}

/** Root wrapper for every screen: safe area, background, status bar, keyboard handling. */
export const AppScreen = ({
  children,
  scroll = false,
  edges = ['top', 'bottom'],
  padded = true,
  keyboardAware = false,
  refreshControl,
  testID,
}: IAppScreenProps) => {
  const styles = useStyles();
  const { dark } = useTheme();

  const content = scroll ? (
    <ScrollView
      contentContainerStyle={[styles.scrollContent, padded && styles.padded]}
      keyboardShouldPersistTaps="handled"
      refreshControl={refreshControl}
    >
      {children}
    </ScrollView>
  ) : (
    <>{children}</>
  );

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.root, !scroll && padded && styles.padded]}
      testID={testID}
    >
      <StatusBar style={dark ? 'light' : 'dark'} />
      {keyboardAware ? (
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          {content}
        </KeyboardAvoidingView>
      ) : (
        content
      )}
    </SafeAreaView>
  );
};

const useStyles = makeStyles(({ colors, spacing }) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.background },
    flex: { flex: 1 },
    padded: { paddingHorizontal: spacing.lg },
    scrollContent: { flexGrow: 1, paddingVertical: spacing.lg },
  })
);
