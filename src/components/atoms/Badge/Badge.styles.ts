import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme, ColorKey } from '@/theme';

export const badgeSheet = StyleSheet.create({
  text: {
    includeFontPadding: false,
  },
});

export const buildBadgeContainer = (
  theme: Theme,
  showCount: boolean,
  size: 'sm' | 'md',
  color: ColorKey,
  isDot: boolean,
): { dimension: number; container: ViewStyle } => {
  const dimension = isDot ? (size === 'md' ? 10 : 8) : size === 'md' ? 22 : 18;
  return {
    dimension,
    container: {
      minWidth: dimension,
      height: dimension,
      paddingHorizontal: showCount ? 5 : 0,
      borderRadius: dimension / 2,
      backgroundColor: theme.colors[color],
      alignItems: 'center',
      justifyContent: 'center',
    },
  };
};
