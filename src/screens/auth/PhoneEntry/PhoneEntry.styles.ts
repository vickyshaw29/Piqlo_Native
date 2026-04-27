import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const buildPhoneEntryStyles = (
  theme: Theme,
  insetTop: number,
  insetBottom: number,
) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.colors.canvas },
    content: {
      flex: 1,
      paddingTop: insetTop + theme.spacing['3'],
      paddingHorizontal: theme.layout.screenPaddingH,
      paddingBottom: theme.spacing['6'],
    },
    topNav: {
      height: theme.layout.topNavHeight,
      flexDirection: 'row',
      alignItems: 'center',
    },
    eyebrow: {
      marginTop: theme.spacing['8'],
    },
    title: {
      marginTop: theme.spacing['2'],
    },
    subtitle: {
      marginTop: theme.spacing['3'],
    },
    fieldRow: {
      marginTop: theme.spacing['10'],
      flexDirection: 'row',
      alignItems: 'center',
      paddingBottom: theme.spacing['3'],
      borderBottomWidth: StyleSheet.hairlineWidth,
    },
    fieldRowFocused: {
      borderBottomColor: theme.colors.lineStrong,
    },
    fieldRowBlurred: {
      borderBottomColor: theme.colors.line,
    },
    prefix: {
      ...theme.type.headingM,
      color: theme.colors.ink,
      marginRight: theme.spacing['3'],
      paddingTop: 0,
      paddingBottom: 0,
      paddingVertical: 0,
      paddingHorizontal: 0,
      textAlignVertical: 'center',
      includeFontPadding: false,
    },
    input: {
      flex: 1,
      ...theme.type.headingM,
      color: theme.colors.ink,
      paddingTop: 0,
      paddingBottom: 0,
      paddingVertical: 0,
      paddingHorizontal: 0,
      textAlignVertical: 'center',
      includeFontPadding: false,
    },
    errorRow: {
      marginTop: theme.spacing['3'],
    },
    legal: {
      marginTop: theme.spacing['5'],
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    legalLink: {
      textDecorationLine: 'underline',
    },
    ctaBlock: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      paddingHorizontal: theme.layout.screenPaddingH,
      paddingTop: theme.spacing['5'],
      paddingBottom: insetBottom + theme.spacing['5'],
      backgroundColor: theme.colors.canvas,
    },
    ctaButton: {
      height: theme.spacing['14'],
    },
  });
