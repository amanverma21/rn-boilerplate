import { createContext, useContext, useMemo, type PropsWithChildren } from 'react';
import { useColorScheme } from 'react-native';

import { usePreferencesStore } from '@/stores/preferencesStore';

import { darkColors, lightColors, type IThemeColors } from './colors';
import { radius, spacing, typography } from './tokens';

export interface ITheme {
  dark: boolean;
  colors: IThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
}

const buildTheme = (dark: boolean): ITheme => ({
  dark,
  colors: dark ? darkColors : lightColors,
  spacing,
  radius,
  typography,
});

const ThemeContext = createContext<ITheme>(buildTheme(false));

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const systemScheme = useColorScheme();
  const preference = usePreferencesStore(s => s.theme);
  const dark = preference === 'system' ? systemScheme === 'dark' : preference === 'dark';
  const theme = useMemo(() => buildTheme(dark), [dark]);

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);

/**
 * Theme-aware StyleSheet factory, memoised per theme.
 * const useStyles = makeStyles(t => ({ root: { backgroundColor: t.colors.background } }));
 */
export const makeStyles =
  <T,>(factory: (theme: ITheme) => T) =>
  (): T => {
    const theme = useTheme();

    return useMemo(() => factory(theme), [theme]);
  };
