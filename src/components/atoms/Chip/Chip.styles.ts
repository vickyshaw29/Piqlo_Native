import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const chipSheet = StyleSheet.create({
  iconLeading: {
    marginRight: 4,
  },
  removeWrap: {
    marginLeft: 4,
  },
});

export const buildChipContainer = (
  theme: Theme,
  selected: boolean,
  size: 'sm' | 'md',
): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: size === 'md' ? theme.spacing['3'] : theme.spacing['2'],
  paddingVertical: size === 'md' ? theme.spacing['1.5'] : theme.spacing['1'],
  backgroundColor: selected ? theme.colors.ink : theme.colors.chipFill,
  borderRadius: theme.radius.none,
  borderWidth: selected ? 0 : StyleSheet.hairlineWidth,
  borderColor: theme.colors.chipBorder,
  minHeight: size === 'md' ? 32 : 26,
});
