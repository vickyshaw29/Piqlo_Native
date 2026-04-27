import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const tabBarSheet = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 4,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  paddingTop: 12,
  backgroundColor: theme.colors.canvas,
  borderTopWidth: StyleSheet.hairlineWidth,
  borderTopColor: theme.colors.line,
});

export const buildActiveDot = (theme: Theme): ViewStyle => ({
  width: 3,
  height: 3,
  borderRadius: 999,
  marginBottom: 6,
  backgroundColor: theme.colors.ink,
});
