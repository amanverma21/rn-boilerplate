import { Text, type TextProps } from 'react-native';

import { useTheme, type IThemeColors, type TypographyVariant } from '@/theme';

export interface IAppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: keyof IThemeColors;
  align?: 'left' | 'center' | 'right';
}

/** Use instead of Text. Font scaling is capped so large accessibility sizes don't break layouts. */
export const AppText = ({
  variant = 'body',
  color = 'textPrimary',
  align,
  style,
  maxFontSizeMultiplier = 1.4,
  ...rest
}: IAppTextProps) => {
  const theme = useTheme();
  return (
    <Text
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={[
        theme.typography[variant],
        { color: theme.colors[color] },
        align && { textAlign: align },
        style,
      ]}
      {...rest}
    />
  );
};
