import { View } from 'react-native';

import { spacing, type Spacing } from '@/theme';

/** Fixed gap between siblings when `gap` on the parent isn't an option. `flex` fills remaining space. */
export const AppSpacer = ({ size = 'md', flex }: { size?: Spacing; flex?: boolean }) => (
  <View style={flex ? { flex: 1 } : { width: spacing[size], height: spacing[size] }} />
);
