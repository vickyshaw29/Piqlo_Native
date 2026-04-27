import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const emptySheet = StyleSheet.create({
  iconWrap: {
    marginBottom: 16,
  },
  body: {
    marginTop: 8,
    textAlign: 'center',
  },
  ctaWrap: {
    marginTop: 24,
    minWidth: 200,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  paddingHorizontal: theme.spacing['6'],
  paddingVertical: theme.spacing['12'],
});
