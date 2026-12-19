import { Ionicons } from '@expo/vector-icons';
import { type ComponentProps } from 'react';

import { normalize, useTheme, type IThemeColors } from '@/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export interface IAppIconProps {
  name: IconName;
  size?: number;
  color?: keyof IThemeColors;
  accessibilityLabel?: string;
}

/** Vector icon with theme colors. Decorative by default (hidden from screen readers). */
export const AppIcon = ({
  name,
  size = 20,
  color = 'textPrimary',
  accessibilityLabel,
}: IAppIconProps) => {
  const { colors } = useTheme();
  return (
    <Ionicons
      name={name}
      size={normalize(size)}
      color={colors[color]}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!accessibilityLabel}
      importantForAccessibility={accessibilityLabel ? 'yes' : 'no-hide-descendants'}
    />
  );
};
