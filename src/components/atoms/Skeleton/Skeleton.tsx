import React, { useEffect } from 'react';
import { View, type ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { useTheme } from '@/theme';
import type { ColorKey, RadiusKey } from '@/theme';

import { buildShimmerOverlay, buildSkeletonBase } from './Skeleton.styles';

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: RadiusKey;
  color?: ColorKey;
  shimmerColor?: ColorKey;
  count?: number;
  gap?: number;
  style?: ViewStyle;
}

export const Skeleton = ({
  width = '100%',
  height = 16,
  radius = 'sm',
  color = 'surfaceSunken',
  shimmerColor = 'surfaceMuted',
  count = 1,
  gap = 8,
  style,
}: SkeletonProps) => {
  const theme = useTheme();
  const progress = useSharedValue(0);

  const shimmer = theme.motion.skeleton;

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: shimmer.shimmerDuration }),
      -1,
      true,
    );
    return () => cancelAnimation(progress);
  }, [progress, shimmer.shimmerDuration]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity:
      shimmer.shimmerOpacityFrom +
      progress.value * (shimmer.shimmerOpacityTo - shimmer.shimmerOpacityFrom),
  }));

  const baseStyle = buildSkeletonBase(theme, width, height, radius, color);
  const overlayStyle = buildShimmerOverlay(theme, shimmerColor);

  if (count === 1) {
    return (
      <Animated.View style={[baseStyle, animatedStyle, style]}>
        <Animated.View style={overlayStyle} />
      </Animated.View>
    );
  }

  return (
    <View>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={i > 0 ? { marginTop: gap } : undefined}>
          <Animated.View style={[baseStyle, animatedStyle, style]}>
            <Animated.View style={overlayStyle} />
          </Animated.View>
        </View>
      ))}
    </View>
  );
};
