import { StyleSheet, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const railSheet = StyleSheet.create({
  headerWrap: {
    marginBottom: 0,
  },
  separator: {
    width: 12,
  },
});

export const buildContainer = (): ViewStyle => ({
  width: '100%',
});

export const buildContentInset = (theme: Theme): ViewStyle => ({
  paddingLeft: theme.layout.screenPaddingH,
  paddingRight: theme.layout.screenPaddingH,
});
