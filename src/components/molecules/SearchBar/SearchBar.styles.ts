import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const searchSheet = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconLeading: {
    marginRight: 8,
  },
  iconTrailing: {
    marginLeft: 8,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'center',
  height: 44,
  paddingHorizontal: theme.spacing['3'],
  backgroundColor: theme.colors.surfaceSunken,
  borderRadius: theme.radius.none,
});

export const buildInput = (theme: Theme): TextStyle => ({
  ...theme.type.bodyM,
  color: theme.colors.ink,
  flex: 1,
  paddingVertical: 0,
  margin: 0,
});
