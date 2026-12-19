import { Switch, type SwitchProps } from 'react-native';

import { useTheme } from '@/theme';

export interface IAppSwitchProps extends Omit<SwitchProps, 'value' | 'onValueChange'> {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel: string;
}

/** Themed native switch. A label is required for screen readers. */
export const AppSwitch = ({ value, onValueChange, ...rest }: IAppSwitchProps) => {
  const { colors } = useTheme();
  return (
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: colors.border, true: colors.primary }}
      thumbColor={colors.background}
      ios_backgroundColor={colors.border}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      {...rest}
    />
  );
};
