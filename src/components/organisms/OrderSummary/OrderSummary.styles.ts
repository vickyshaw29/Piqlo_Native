import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const summarySheet = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
  },
});

export const buildContainer = (): ViewStyle => ({
  flexDirection: 'column',
});

export const buildTotalRule = (theme: Theme): ViewStyle => ({
  borderTopWidth: StyleSheet.hairlineWidth,
  borderTopColor: theme.colors.line,
  marginTop: theme.spacing['2'],
});
