import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const buildSwatchRing = (theme: Theme, size: number, selected: boolean): ViewStyle => {
  const ringSize = size + 8;
  return {
    width: ringSize,
    height: ringSize,
    borderRadius: ringSize / 2,
    borderWidth: selected ? 1 : 0,
    borderColor: theme.colors.lineStrong,
    alignItems: 'center',
    justifyContent: 'center',
  };
};

export const buildSwatchInner = (theme: Theme, color: string, size: number): ViewStyle => ({
  width: size,
  height: size,
  borderRadius: size / 2,
  backgroundColor: color,
  borderWidth: StyleSheet.hairlineWidth,
  borderColor: theme.colors.line,
});

export const buildDisabledStripe = (theme: Theme, size: number): ViewStyle => ({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderRadius: size / 2,
  backgroundColor: 'transparent',
  borderWidth: 1,
  borderColor: theme.colors.inkFaint,
  transform: [{ rotate: '-45deg' }],
  borderTopWidth: 0,
  borderRightWidth: 0,
  borderLeftWidth: 0,
});
