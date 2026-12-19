import { Image, type ImageProps } from 'expo-image';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { useTheme } from '@/theme';

export interface IAppImageProps extends Omit<ImageProps, 'source'> {
  /** Remote URL or a required local asset. */
  source: string | number | null | undefined;
  /** Shown when source is empty or fails to load. */
  fallback?: number;
  blurhash?: string;
}

/** Use for every image. Caches to disk, fades in, and never shows a broken image. */
export const AppImage = ({
  source,
  fallback,
  blurhash,
  contentFit = 'cover',
  transition = 200,
  style,
  ...rest
}: IAppImageProps) => {
  const { colors } = useTheme();
  const [failed, setFailed] = useState(false);
  const resolved =
    !source || failed ? fallback : typeof source === 'string' ? { uri: source } : source;

  return (
    <Image
      source={resolved}
      placeholder={blurhash ? { blurhash } : undefined}
      contentFit={contentFit}
      transition={transition}
      cachePolicy="memory-disk"
      onError={() => setFailed(true)}
      style={[styles.base, { backgroundColor: colors.surfaceMuted }, style]}
      {...rest}
    />
  );
};

const styles = StyleSheet.create({ base: { overflow: 'hidden' } });
