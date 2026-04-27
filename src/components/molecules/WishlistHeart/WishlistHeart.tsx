import React, { useEffect } from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Icon, Pressable } from '@/components/atoms';
import { useTheme } from '@/theme';

import { heartSheet } from './WishlistHeart.styles';

export interface WishlistHeartProps {
  active: boolean;
  onToggle: () => void;
  size?: 'sm' | 'md';
}

export const WishlistHeart = ({ active, onToggle, size = 'md' }: WishlistHeartProps) => {
  const theme = useTheme();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (active) {
      scale.value = withSequence(
        withSpring(theme.motion.scale.pop, theme.motion.spring.pop),
        withTiming(1, { duration: theme.motion.duration.fast }),
      );
    }
  }, [active, scale, theme.motion]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPress={onToggle}
      style={heartSheet.hit}
      accessibilityRole="button"
      accessibilityLabel={active ? 'Remove from wishlist' : 'Add to wishlist'}
      accessibilityState={{ selected: active }}
      haptic="impactMedium"
      pressedScale={theme.motion.scale.pressTight}
    >
      <Animated.View style={animatedStyle}>
        <Icon
          name="Heart"
          size={size === 'md' ? 'md' : 'sm'}
          weight={active ? 'fill' : 'regular'}
          color={active ? 'sale' : 'ink'}
        />
      </Animated.View>
    </Pressable>
  );
};
