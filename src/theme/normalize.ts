import { Dimensions, PixelRatio } from 'react-native';

/** Design width the mockups are drawn at (Figma frame width). */
const DESIGN_WIDTH = 375;
/** Cap scaling so tablets and foldables don't blow up the UI. */
const MAX_SCALE = 1.3;

/** Scale a design-pixel value to the current screen width, rounded to whole device pixels. */
export const normalize = (size: number): number => {
  const { width, height } = Dimensions.get('window');
  const shortSide = Math.min(width, height);
  const scale = Math.min(shortSide / DESIGN_WIDTH, MAX_SCALE);
  return Math.round(PixelRatio.roundToNearestPixel(size * scale));
};
