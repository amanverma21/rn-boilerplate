import { normalize } from './normalize';

/** 4pt spacing scale. Use these instead of raw numbers. */
export const spacing = {
  none: 0,
  xxs: normalize(2),
  xs: normalize(4),
  sm: normalize(8),
  md: normalize(12),
  lg: normalize(16),
  xl: normalize(24),
  xxl: normalize(32),
  xxxl: normalize(48),
} as const;

export const radius = {
  none: 0,
  sm: normalize(6),
  md: normalize(10),
  lg: normalize(16),
  xl: normalize(24),
  pill: 999,
} as const;

/** System font by default. Swap `family` values after adding fonts via expo-font. */
export const fonts = {
  family: {
    regular: undefined as string | undefined,
    medium: undefined as string | undefined,
    semiBold: undefined as string | undefined,
    bold: undefined as string | undefined,
  },
  weight: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
} as const;

export const typography = {
  display: { fontSize: normalize(32), lineHeight: normalize(40), fontWeight: fonts.weight.bold },
  h1: { fontSize: normalize(24), lineHeight: normalize(32), fontWeight: fonts.weight.bold },
  h2: { fontSize: normalize(20), lineHeight: normalize(28), fontWeight: fonts.weight.semiBold },
  h3: { fontSize: normalize(17), lineHeight: normalize(24), fontWeight: fonts.weight.semiBold },
  body: { fontSize: normalize(15), lineHeight: normalize(22), fontWeight: fonts.weight.regular },
  bodyMedium: {
    fontSize: normalize(15),
    lineHeight: normalize(22),
    fontWeight: fonts.weight.medium,
  },
  caption: { fontSize: normalize(13), lineHeight: normalize(18), fontWeight: fonts.weight.regular },
  label: { fontSize: normalize(12), lineHeight: normalize(16), fontWeight: fonts.weight.medium },
} as const;

export type Spacing = keyof typeof spacing;
export type Radius = keyof typeof radius;
export type TypographyVariant = keyof typeof typography;
