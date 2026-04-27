import React, { useCallback } from 'react';
import {
  Pressable as RNPressable,
  type GestureResponderEvent,
  type PressableProps as RNPressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import ReactNativeHapticFeedback, {
  HapticFeedbackTypes,
} from 'react-native-haptic-feedback';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { useTheme } from '@/theme';

import { HAPTIC_OPTIONS } from './Pressable.styles';

const AnimatedPressable = Animated.createAnimatedComponent(RNPressable);

export type HapticIntensity = keyof typeof HapticFeedbackTypes | 'none';

export interface PressableProps extends Omit<RNPressableProps, 'style'> {
  children?: React.ReactNode;
  haptic?: HapticIntensity;
  pressedScale?: number;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

export const Pressable = ({
  children,
  haptic = 'selection',
  pressedScale,
  style,
  disabled,
  onPress,
  onPressIn,
  onPressOut,
  ...rest
}: PressableProps) => {
  const theme = useTheme();
  const targetScale = pressedScale ?? theme.motion.scale.press;
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: disabled ? theme.motion.opacity.disabled : 1,
  }));

  const handlePressIn = useCallback(
    (e: GestureResponderEvent) => {
      scale.value = withSpring(targetScale, theme.motion.spring.press);
      onPressIn?.(e);
    },
    [scale, targetScale, theme.motion.spring.press, onPressIn],
  );

  const handlePressOut = useCallback(
    (e: GestureResponderEvent) => {
      scale.value = withSpring(1, theme.motion.spring.press);
      onPressOut?.(e);
    },
    [scale, theme.motion.spring.press, onPressOut],
  );

  const handlePress = useCallback(
    (e: GestureResponderEvent) => {
      if (haptic !== 'none') {
        ReactNativeHapticFeedback.trigger(haptic, HAPTIC_OPTIONS);
      }
      onPress?.(e);
    },
    [haptic, onPress],
  );

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...rest}
      disabled={disabled}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[animatedStyle, style]}
    >
      {children}
    </AnimatedPressable>
  );
};
