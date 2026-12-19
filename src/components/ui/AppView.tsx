import { View, type ViewProps, type ViewStyle } from 'react-native';

import { extractSpacing, type ISpacingProps } from './spacingProps';

export interface IAppViewProps extends ViewProps, ISpacingProps {
  row?: boolean;
  center?: boolean;
  flex?: number;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
}

/** Use instead of View. `<AppView row center px="lg" gap="sm">` */
export const AppView = (props: IAppViewProps) => {
  const { spacingStyle, rest } = extractSpacing(props);
  const { row, center, flex, align, justify, style, ...viewProps } = rest;

  return (
    <View
      style={[
        spacingStyle,
        row && { flexDirection: 'row' },
        center && { alignItems: 'center', justifyContent: 'center' },
        flex !== undefined && { flex },
        align && { alignItems: align },
        justify && { justifyContent: justify },
        style,
      ]}
      {...viewProps}
    />
  );
};
