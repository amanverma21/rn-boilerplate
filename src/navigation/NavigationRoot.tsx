import { DarkTheme, DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { useMemo, useRef } from 'react';

import { analytics } from '@/core/analytics/analytics';
import { useTheme } from '@/theme';

import { linking } from './linking';
import { navigationRef } from './navigationRef';
import { RootNavigator } from './RootNavigator';

/** Container with theming, deep linking and automatic screen-view analytics. */
export const NavigationRoot = ({ onReady }: { onReady?: () => void }) => {
  const theme = useTheme();
  const currentRoute = useRef<string | undefined>(undefined);

  const navTheme = useMemo<Theme>(() => {
    const base = theme.dark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: theme.colors.primary,
        background: theme.colors.background,
        card: theme.colors.background,
        text: theme.colors.textPrimary,
        border: theme.colors.border,
      },
    };
  }, [theme]);

  const trackScreen = () => {
    const name = navigationRef.getCurrentRoute()?.name;
    if (name && name !== currentRoute.current) {
      currentRoute.current = name;
      analytics.screen(name);
    }
  };

  return (
    <NavigationContainer
      ref={navigationRef}
      theme={navTheme}
      linking={linking}
      onReady={() => {
        trackScreen();
        onReady?.();
      }}
      onStateChange={trackScreen}
    >
      <RootNavigator />
    </NavigationContainer>
  );
};
