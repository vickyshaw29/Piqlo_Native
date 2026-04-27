import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const heroSheet = StyleSheet.create({
  paginationDots: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
  },
  thumbsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 6,
  },
});

export const buildDot = (theme: Theme, active: boolean): ViewStyle => ({
  width: 6,
  height: 6,
  borderRadius: 3,
  marginHorizontal: 3,
  backgroundColor: active ? theme.colors.ink : theme.colors.line,
});

export const buildThumb = (theme: Theme, active: boolean, size: number): ViewStyle => ({
  width: size,
  height: size,
  borderWidth: active ? 1 : StyleSheet.hairlineWidth,
  borderColor: active ? theme.colors.ink : theme.colors.line,
});

export const buildSlide = (width: number): ViewStyle => ({
  width,
  aspectRatio: 3 / 4,
});
