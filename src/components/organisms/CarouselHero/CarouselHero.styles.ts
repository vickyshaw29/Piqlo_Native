import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const carouselSheet = StyleSheet.create({
  imageWrap: {
    position: 'relative',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '55%',
  },
  contentLayer: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 24,
    flexDirection: 'column',
  },
  bodyTop: {
    marginTop: 8,
  },
});

export const buildContainer = (): ViewStyle => ({
  width: '100%',
});

export const buildCtaPill = (theme: Theme): ViewStyle => ({
  alignSelf: 'flex-start',
  paddingHorizontal: theme.spacing['4'],
  paddingVertical: theme.spacing['2'],
  backgroundColor: theme.colors.canvas,
  marginTop: theme.spacing['4'],
});
