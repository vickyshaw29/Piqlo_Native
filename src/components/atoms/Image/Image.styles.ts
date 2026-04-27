import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme, AspectRatio, ColorKey } from '@/theme';

export const imageSheet = StyleSheet.create({
  fillFade: {
    width: '100%',
    height: '100%',
  },
});

export const buildImageContainer = (
  theme: Theme,
  width: number | string,
  height: number | string | undefined,
  aspectRatio: keyof AspectRatio | number,
  placeholderColor: ColorKey,
): ViewStyle => {
  const resolvedAspect =
    typeof aspectRatio === 'number' ? aspectRatio : theme.aspectRatio[aspectRatio];
  return {
    width: width as ViewStyle['width'],
    ...(height ? { height: height as ViewStyle['height'] } : { aspectRatio: resolvedAspect }),
    backgroundColor: theme.colors[placeholderColor],
    overflow: 'hidden',
  };
};
