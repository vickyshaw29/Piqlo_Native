import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const reviewSheet = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  meta: {
    marginLeft: 12,
    flex: 1,
    flexDirection: 'column',
  },
  starsRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  body: {
    marginTop: 8,
  },
  verifiedRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  paddingVertical: theme.spacing['4'],
});
