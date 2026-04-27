import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const buildOnboardHeroStyles = (
  theme: Theme,
  insetTop: number,
  insetBottom: number,
  lineFilledWidth: number,
  lineUnfilledWidth: number,
) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: theme.colors.canvas },
    progressWrap: {
      paddingTop: insetTop + theme.spacing['3'],
      paddingHorizontal: theme.layout.screenPaddingH,
      paddingBottom: theme.spacing['4'],
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.line,
    },
    progressTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: theme.spacing['3'],
    },
    progressLineRow: {
      flexDirection: 'row',
      height: 1,
    },
    progressLineFilled: {
      width: lineFilledWidth,
      height: 1,
      backgroundColor: theme.colors.ink,
    },
    progressLineUnfilled: {
      width: lineUnfilledWidth,
      height: 1,
      backgroundColor: theme.colors.line,
    },
    content: {
      flex: 1,
      paddingTop: theme.spacing['10'],
      paddingHorizontal: theme.layout.screenPaddingH,
      paddingBottom: theme.spacing['6'],
    },
    headline: {},
    subtitle: {
      marginTop: theme.spacing['4'],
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
