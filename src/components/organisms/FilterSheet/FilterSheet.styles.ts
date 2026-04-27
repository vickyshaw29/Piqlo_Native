import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const buildFilterSheetStyles = (theme: Theme) =>
  StyleSheet.create({
    flex: { flex: 1 },
    handleHit: {
      paddingTop: theme.spacing['2'],
      paddingBottom: theme.spacing['3'],
      alignItems: 'center',
    },
    grabHandle: {
      width: theme.spacing['10'],
      height: theme.spacing['1'] + theme.spacing['0.5'] / 2,
      backgroundColor: theme.colors.inkFaint,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.layout.screenPaddingH,
      paddingTop: theme.spacing['5'],
    },
    scroll: {
      paddingHorizontal: theme.layout.screenPaddingH,
      paddingTop: theme.spacing['6'],
      paddingBottom: theme.spacing['8'] + theme.spacing['14'] + theme.spacing['6'],
    },
    sectionEyebrow: {
      marginBottom: theme.spacing['3'],
    },
    sectionGap: {
      height: theme.spacing['7'],
    },
    chipRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing['2'],
    },
    chipBase: {
      height: theme.spacing['8'],
      paddingHorizontal: theme.spacing['4'] - theme.spacing['0.5'],
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: StyleSheet.hairlineWidth,
    },
    chipSelected: {
      backgroundColor: theme.colors.ink,
      borderColor: theme.colors.ink,
    },
    chipUnselected: {
      backgroundColor: theme.colors.canvas,
      borderColor: theme.colors.line,
    },
    swatchRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing['3'],
    },
    sortRow: {
      paddingVertical: theme.spacing['3'] + theme.spacing['0.5'],
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.line,
    },
    sortBox: {
      width: theme.spacing['3'] + theme.spacing['0.5'],
      height: theme.spacing['3'] + theme.spacing['0.5'],
      borderWidth: StyleSheet.hairlineWidth,
    },
    sortBoxSelected: {
      borderColor: theme.colors.ink,
      backgroundColor: theme.colors.ink,
    },
    sortBoxUnselected: {
      borderColor: theme.colors.line,
      backgroundColor: theme.colors.canvas,
    },
    ctaWrap: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      paddingHorizontal: theme.layout.screenPaddingH,
    },
    ctaButton: {
      height: theme.spacing['14'],
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.brand,
    },
  });

export type FilterSheetStyles = ReturnType<typeof buildFilterSheetStyles>;
