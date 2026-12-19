import { type ViewStyle } from 'react-native';

import { spacing, type Spacing } from '@/theme';

/** Shorthand spacing props shared by AppView and AppPressable, in theme spacing tokens. */
export interface ISpacingProps {
  p?: Spacing;
  px?: Spacing;
  py?: Spacing;
  pt?: Spacing;
  pb?: Spacing;
  m?: Spacing;
  mx?: Spacing;
  my?: Spacing;
  mt?: Spacing;
  mb?: Spacing;
  gap?: Spacing;
}

const MAP = {
  p: 'padding',
  px: 'paddingHorizontal',
  py: 'paddingVertical',
  pt: 'paddingTop',
  pb: 'paddingBottom',
  m: 'margin',
  mx: 'marginHorizontal',
  my: 'marginVertical',
  mt: 'marginTop',
  mb: 'marginBottom',
  gap: 'gap',
} as const satisfies Record<keyof ISpacingProps, keyof ViewStyle>;

/** Splits spacing shorthands out of props and converts them to a style object. */
export const extractSpacing = <P extends ISpacingProps>(props: P) => {
  const style: ViewStyle = {};
  const rest = { ...props };
  (Object.keys(MAP) as (keyof ISpacingProps)[]).forEach(key => {
    const token = props[key];
    if (token !== undefined) style[MAP[key]] = spacing[token];
    delete rest[key];
  });
  return { spacingStyle: style, rest: rest as Omit<P, keyof ISpacingProps> };
};
