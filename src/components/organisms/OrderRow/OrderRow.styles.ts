import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const orderRowSheet = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  thumbsRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  thumb: {
    width: 64,
    aspectRatio: 3 / 4,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  paddingVertical: theme.spacing['4'],
});
