import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const variantSheet = StyleSheet.create({
  block: {
    flexDirection: 'column',
  },
  rowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  swatchRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  sizeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
});

export const buildBlockSpacing = (theme: Theme): ViewStyle => ({
  marginTop: theme.spacing['5'],
});
