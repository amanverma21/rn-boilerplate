import { useNavigation } from '@react-navigation/native';
import { type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { makeStyles } from '@/theme';

import { AppIcon } from './AppIcon';
import { AppPressable } from './AppPressable';
import { AppText } from './AppText';
import { AppView } from './AppView';

export interface IAppHeaderProps {
  title?: string;
  /** Defaults to navigation.goBack when the screen can go back. */
  onBack?: () => void;
  showBack?: boolean;
  right?: ReactNode;
  /** Add the top safe-area inset (when the screen has no native header). */
  withInset?: boolean;
}

/** Custom in-screen header for screens that hide the native header. */
export const AppHeader = ({
  title,
  onBack,
  showBack,
  right,
  withInset = true,
}: IAppHeaderProps) => {
  const styles = useStyles();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const canGoBack = showBack ?? navigation.canGoBack();
  const handleBack = onBack ?? (() => navigation.goBack());

  return (
    <AppView row align="center" style={[styles.header, withInset && { paddingTop: insets.top }]}>
      <AppView style={styles.side}>
        {canGoBack ? (
          <AppPressable onPress={handleBack} accessibilityLabel="Go back" style={styles.iconButton}>
            <AppIcon name="chevron-back" size={24} />
          </AppPressable>
        ) : null}
      </AppView>
      <AppText
        variant="h3"
        numberOfLines={1}
        align="center"
        style={styles.title}
        accessibilityRole="header"
      >
        {title}
      </AppText>
      <AppView style={[styles.side, styles.right]}>{right}</AppView>
    </AppView>
  );
};

const useStyles = makeStyles(({ spacing }) =>
  StyleSheet.create({
    header: { minHeight: 56, paddingHorizontal: spacing.sm },
    side: { width: 56, justifyContent: 'center' },
    right: { alignItems: 'flex-end' },
    title: { flex: 1 },
    iconButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  })
);
