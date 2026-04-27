import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const addressSheet = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badgeWrap: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  body: {
    marginTop: 6,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 24,
    marginTop: 12,
  },
});

export const buildContainer = (theme: Theme, selected: boolean): ViewStyle => ({
  flexDirection: 'column',
  paddingHorizontal: theme.spacing['4'],
  paddingVertical: theme.spacing['4'],
  borderWidth: 1,
  borderColor: selected ? theme.colors.ink : theme.colors.line,
});

export const buildBadge = (theme: Theme): ViewStyle => ({
  paddingHorizontal: theme.spacing['2'],
  paddingVertical: theme.spacing['0.5'],
  backgroundColor: theme.colors.ink,
});
