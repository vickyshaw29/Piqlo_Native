import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const toastSheet = StyleSheet.create({
  iconWrap: {
    marginRight: 12,
  },
  textCol: {
    flex: 1,
    flexDirection: 'column',
  },
  actionWrap: {
    marginLeft: 12,
  },
});

export const buildContainer = (theme: Theme): ViewStyle => ({
  flexDirection: 'row',
  alignItems: 'center',
  paddingVertical: theme.spacing['3'],
  paddingHorizontal: theme.spacing['4'],
  backgroundColor: theme.colors.ink,
  borderRadius: theme.radius.md,
  marginHorizontal: theme.spacing['4'],
  marginBottom: theme.spacing['4'],
  ...theme.shadows.toast,
});
