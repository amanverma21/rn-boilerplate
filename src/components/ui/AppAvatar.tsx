import { StyleSheet, View } from 'react-native';

import { normalize, useTheme } from '@/theme';

import { AppImage } from './AppImage';
import { AppText } from './AppText';

export interface IAppAvatarProps {
  name: string;
  uri?: string | null;
  size?: number;
}

export const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('');

/** Photo when available, otherwise initials. */
export const AppAvatar = ({ name, uri, size = 40 }: IAppAvatarProps) => {
  const { colors } = useTheme();
  const dimension = normalize(size);
  const shape = { width: dimension, height: dimension, borderRadius: dimension / 2 };

  if (uri) return <AppImage source={uri} style={shape} accessibilityLabel={name} />;
  return (
    <View
      accessible
      accessibilityLabel={name}
      style={[styles.initials, shape, { backgroundColor: colors.primary }]}
    >
      <AppText color="onPrimary" style={{ fontSize: dimension * 0.4 }} maxFontSizeMultiplier={1}>
        {getInitials(name)}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({ initials: { alignItems: 'center', justifyContent: 'center' } });
