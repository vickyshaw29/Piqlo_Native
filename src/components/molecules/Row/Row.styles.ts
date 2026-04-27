import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const rowSheet = StyleSheet.create({
  leadingWrap: {
    marginRight: 12,
  },
  centerCol: {
    flex: 1,
    flexDirection: 'column',
  },
  trailingWrap: {
    marginLeft: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'center',
  minHeight: 56,
  paddingVertical: theme.spacing['3'],
});
