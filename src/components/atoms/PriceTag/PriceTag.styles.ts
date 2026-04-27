import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';
import type { TypographyVariant } from '@/theme';

export const priceSheet = StyleSheet.create({
  strike: {
    textDecorationLine: 'line-through',
  },
});

export const sizeMap: Record<'sm' | 'md' | 'lg', TypographyVariant> = {
  sm: 'priceS',
  md: 'priceM',
  lg: 'priceL',
};

export const buildContainer = (theme: Theme, align: 'left' | 'right'): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'baseline',
  justifyContent: align === 'right' ? 'flex-end' : 'flex-start',
  columnGap: theme.spacing['2'],
  flexWrap: 'wrap',
});

export const strikeStyle: TextStyle = priceSheet.strike;
