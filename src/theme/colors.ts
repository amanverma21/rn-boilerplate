/** Raw palette. Components never use these directly; they use semantic theme colors. */
const palette = {
  white: '#FFFFFF',
  black: '#000000',
  grey50: '#F8F9FC',
  grey100: '#F1F3F7',
  grey200: '#E3E6EC',
  grey400: '#9AA1AE',
  grey600: '#5F6673',
  grey800: '#2A2E35',
  grey900: '#1F1F1F',
  dark0: '#121212',
  dark1: '#1C1C1E',
  dark2: '#2C2C2E',
  blue600: '#1A73E8',
  blue700: '#1557B0',
  green500: '#1E8E3E',
  blue300: '#8AB4F8',
  blue400: '#669DF6',
  red500: '#D93025',
  amber500: '#F9AB00',
  blue500: '#4285F4',
} as const;

export interface IThemeColors {
  primary: string;
  primaryPressed: string;
  onPrimary: string;
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  skeleton: string;
  shadow: string;
  backdrop: string;
}

export const lightColors: IThemeColors = {
  primary: palette.blue600,
  primaryPressed: palette.blue700,
  onPrimary: palette.white,
  background: palette.white,
  surface: palette.grey50,
  surfaceMuted: palette.grey100,
  border: palette.grey200,
  textPrimary: palette.grey900,
  textSecondary: palette.grey600,
  textDisabled: palette.grey400,
  success: palette.green500,
  warning: palette.amber500,
  error: palette.red500,
  info: palette.blue500,
  skeleton: palette.grey200,
  shadow: palette.black,
  backdrop: 'rgba(0, 0, 0, 0.45)',
};

export const darkColors: IThemeColors = {
  primary: palette.blue300,
  primaryPressed: palette.blue400,
  onPrimary: palette.dark0,
  background: palette.dark0,
  surface: palette.dark1,
  surfaceMuted: palette.dark2,
  border: palette.dark2,
  textPrimary: palette.grey50,
  textSecondary: palette.grey400,
  textDisabled: palette.grey600,
  success: palette.green500,
  warning: palette.amber500,
  error: palette.red500,
  info: palette.blue500,
  skeleton: palette.dark2,
  shadow: palette.black,
  backdrop: 'rgba(0, 0, 0, 0.6)',
};
