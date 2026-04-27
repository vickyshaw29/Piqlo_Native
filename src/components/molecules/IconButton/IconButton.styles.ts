import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const iconButtonSheet = StyleSheet.create({
  badgeWrap: {
    position: 'absolute',
    top: -2,
    right: -2,
  },
});

export const buildContainer = (_theme: Theme, size: number): ViewStyle => ({
  width: size,
  height: size,
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
});

export const buildSizeMap = (): Record<'sm' | 'md' | 'lg', number> => ({
  sm: 36,
  md: 44,
  lg: 48,
});
