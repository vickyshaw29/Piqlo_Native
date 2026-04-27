import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const cartRowSheet = StyleSheet.create({
  imageWrap: {
    width: 96,
    aspectRatio: 3 / 4,
  },
  meta: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  topMeta: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  metaCol: {
    flex: 1,
    paddingRight: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  flexDirection: 'row',
  paddingVertical: theme.spacing['4'],
  gap: theme.spacing['3'],
});
