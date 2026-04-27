import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const productCardSheet = StyleSheet.create({
  imageWrap: {
    position: 'relative',
  },
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  newBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  meta: {
    flexDirection: 'column',
  },
  titleLine: {
    marginTop: 4,
    minHeight: 40,
  },
  priceLine: {
    marginTop: 6,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  flexDirection: 'column',
  backgroundColor: theme.colors.canvas,
});

export const buildMetaWrap = (theme: Theme): ViewStyle => ({
  flexDirection: 'column',
  paddingTop: theme.spacing['2'],
  paddingHorizontal: theme.spacing['1'],
});

export const buildBadge = (theme: Theme): ViewStyle => ({
  backgroundColor: theme.colors.ink,
  position: 'absolute',
  top: 8,
  left: 8,
  paddingHorizontal: 6,
  paddingVertical: 2,
});
