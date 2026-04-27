import type { ViewStyle } from 'react-native';

import type { Theme, ColorKey, RadiusKey } from '@/theme';

export const buildSkeletonBase = (
  theme: Theme,
  width: number | string,
  height: number | string,
  radius: RadiusKey,
  color: ColorKey,
): ViewStyle => ({
  width: width as ViewStyle['width'],
  height: height as ViewStyle['height'],
  borderRadius: theme.radius[radius],
  backgroundColor: theme.colors[color],
  overflow: 'hidden',
});

export const buildShimmerOverlay = (theme: Theme, shimmerColor: ColorKey): ViewStyle => ({
  flex: 1,
  backgroundColor: theme.colors[shimmerColor],
  opacity: 0.4,
});
