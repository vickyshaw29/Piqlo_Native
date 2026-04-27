import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const headerSheet = StyleSheet.create({
  side: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 60,
  },
  sideRight: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: 60,
  },
  center: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trailingItem: {
    marginLeft: 12,
  },
});

export const buildContainer = (theme: Theme, transparent: boolean): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'center',
  height: theme.layout.topNavHeight,
  paddingHorizontal: theme.spacing['4'],
  backgroundColor: transparent ? 'transparent' : theme.colors.canvas,
});
