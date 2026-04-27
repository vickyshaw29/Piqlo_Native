import { StyleSheet, type TextStyle, type ViewStyle } from 'react-native';

import type { Theme } from '@/theme';

export const inputSheet = StyleSheet.create({
  wrap: {
    flexDirection: 'column',
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  helperWrap: {
    marginTop: 6,
  },
  trailing: {
    marginLeft: 8,
  },
  leading: {
    marginRight: 8,
  },
});

export const buildLabelMargin = (theme: Theme): ViewStyle => ({
  marginBottom: theme.spacing['1.5'],
});

export const buildField = (theme: Theme): ViewStyle => ({
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: theme.colors.line,
  paddingBottom: theme.spacing['2'],
  paddingTop: theme.spacing['1'],
});

export const buildFieldFocused = (theme: Theme): ViewStyle => ({
  borderBottomWidth: 1,
  borderBottomColor: theme.colors.lineStrong,
});

export const buildFieldError = (theme: Theme): ViewStyle => ({
  borderBottomWidth: 1,
  borderBottomColor: theme.colors.error,
});

export const buildTextInput = (theme: Theme): TextStyle => ({
  ...theme.type.bodyM,
  color: theme.colors.ink,
  flex: 1,
  paddingVertical: 0,
  margin: 0,
});
