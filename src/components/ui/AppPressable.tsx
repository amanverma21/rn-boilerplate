import * as Haptics from 'expo-haptics';
import { useCallback } from 'react';
import {
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { extractSpacing, type ISpacingProps } from './spacingProps';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface IAppPressableProps extends Omit<PressableProps, 'style'>, ISpacingProps {
  style?: StyleProp<ViewStyle>;
  /** Spring-scale feedback on press. Default true. */
  scaleOnPress?: boolean;
  haptic?: boolean;
}

/** Use instead of TouchableOpacity / Pressable. */
export const AppPressable = (props: IAppPressableProps) => {
  const { spacingStyle, rest } = extractSpacing(props);
  const {
    style,
    scaleOnPress = true,
    haptic = false,
    onPressIn,
    onPressOut,
    onPress,
    disabled,
    accessibilityRole = 'button',
    hitSlop = 8,
    ...pressableProps
  } = rest;
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePressIn = useCallback(
    (e: GestureResponderEvent) => {
      if (scaleOnPress) scale.value = withSpring(0.97, { damping: 20, stiffness: 400 });
      onPressIn?.(e);
    },
    [onPressIn, scale, scaleOnPress]
  );

  const handlePressOut = useCallback(
    (e: GestureResponderEvent) => {
      if (scaleOnPress) scale.value = withSpring(1, { damping: 20, stiffness: 400 });
      onPressOut?.(e);
    },
    [onPressOut, scale, scaleOnPress]
  );

  const handlePress = useCallback(
    (e: GestureResponderEvent) => {
      if (haptic) void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress?.(e);
    },
    [haptic, onPress]
  );

  return (
    <AnimatedPressable
      accessibilityRole={accessibilityRole}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      hitSlop={hitSlop}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[spacingStyle, animatedStyle, style]}
      {...pressableProps}
    />
  );
};
