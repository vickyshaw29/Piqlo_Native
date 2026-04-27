import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const sizeChipSheet = StyleSheet.create({
  strike: {
    textDecorationLine: 'line-through',
  },
});

export const buildContainer = (
  theme: Theme,
  selected: boolean,
  available: boolean,
): ViewStyle => ({
  minWidth: 56,
  height: 44,
  paddingHorizontal: theme.spacing['3'],
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: selected ? theme.colors.ink : theme.colors.canvas,
  borderColor: selected ? theme.colors.ink : theme.colors.line,
  borderWidth: 1,
  opacity: available ? 1 : 0.5,
});

export const buildLabel = (theme: Theme, selected: boolean, available: boolean): TextStyle => ({
  color: selected ? theme.colors.inkInverse : theme.colors.ink,
  textDecorationLine: available ? 'none' : 'line-through',
});
