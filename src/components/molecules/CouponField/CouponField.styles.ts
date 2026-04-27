import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const couponSheet = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appliedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'center',
  borderWidth: 1,
  borderColor: theme.colors.line,
  paddingHorizontal: theme.spacing['3'],
  paddingVertical: theme.spacing['2'],
});

export const buildAppliedContainer = (theme: Theme): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderWidth: 1,
  borderColor: theme.colors.success,
  paddingHorizontal: theme.spacing['3'],
  paddingVertical: theme.spacing['3'],
  backgroundColor: theme.colors.surfaceMuted,
});

export const buildInput = (theme: Theme) => ({
  ...theme.type.bodyM,
  color: theme.colors.ink,
  flex: 1,
  paddingVertical: 0,
  margin: 0,
});
