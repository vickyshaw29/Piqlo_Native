import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const stickySheet = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ctaWrap: {
    flex: 1,
    marginLeft: 16,
  },
  doubleCtaWrap: {
    flexDirection: 'row',
    gap: 12,
  },
  ctaCol: {
    flex: 1,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  paddingHorizontal: theme.layout.screenPaddingH,
  paddingTop: theme.spacing['3'],
  paddingBottom: theme.spacing['4'],
  backgroundColor: theme.colors.canvas,
  borderTopWidth: StyleSheet.hairlineWidth,
  borderTopColor: theme.colors.line,
});
