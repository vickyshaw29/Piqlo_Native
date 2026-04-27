import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const sectionHeaderSheet = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  leadGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  indexSpacer: {
    width: 8,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  paddingHorizontal: theme.layout.screenPaddingH,
  marginBottom: theme.spacing['3'],
});
