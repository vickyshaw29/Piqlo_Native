import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const buildOTPStyles = (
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
    metaRow: {
      marginTop: theme.spacing['3'],
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
    },
    metaSep: {
      marginHorizontal: theme.spacing['1.5'],
    },
    slotsWrap: {
      marginTop: theme.spacing['10'],
      position: 'relative',
    },
    slotsRow: {
      flexDirection: 'row',
    },
    slot: {
      height: theme.spacing['12'],
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomWidth: 1.5,
      borderBottomColor: theme.colors.line,
    },
    slotFilled: {
      borderBottomColor: theme.colors.lineStrong,
    },
    slotActive: {
      borderBottomColor: theme.colors.ink,
    },
    hiddenInput: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      opacity: 0,
    },
    resendRow: {
      marginTop: theme.spacing['5'],
      alignItems: 'flex-start',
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
