import { StyleSheet, View } from 'react-native';

import { spacing as spacingTokens, useTheme, type Spacing } from '@/theme';

export interface IAppDividerProps {
  vertical?: boolean;
  spacing?: Spacing;
}

export const AppDivider = ({ vertical = false, spacing = 'none' }: IAppDividerProps) => {
  const { colors } = useTheme();
  const gap = spacingTokens[spacing];
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no"
      style={
        vertical
          ? {
              width: StyleSheet.hairlineWidth,
              alignSelf: 'stretch',
              marginHorizontal: gap,
              backgroundColor: colors.border,
            }
          : {
              height: StyleSheet.hairlineWidth,
              alignSelf: 'stretch',
              marginVertical: gap,
              backgroundColor: colors.border,
            }
      }
    />
  );
};
