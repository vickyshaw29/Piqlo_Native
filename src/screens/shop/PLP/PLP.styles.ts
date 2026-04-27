import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const buildPLPStyles = (theme: Theme) =>
  StyleSheet.create({
    flex: { flex: 1, backgroundColor: theme.colors.canvas },
    topNav: {
      height: theme.layout.topNavHeight - theme.spacing['1'],
      paddingHorizontal: theme.layout.screenPaddingH,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.line,
    },
    side: {
      minWidth: theme.spacing['16'],
    },
    rightSide: {
      minWidth: theme.spacing['16'],
      alignItems: 'flex-end',
    },
    filterRailWrap: {
      height: theme.layout.filterRailHeight,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.line,
    },
    filterRail: {
      paddingHorizontal: theme.layout.screenPaddingH,
      alignItems: 'center',
      gap: theme.spacing['2'],
    },
    filterChip: {
      height: theme.spacing['8'],
      paddingHorizontal: theme.spacing['4'] - theme.spacing['0.5'],
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing['1.5'],
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.colors.line,
    },
    filterChipApplied: {
      paddingLeft: theme.spacing['3'],
      paddingRight: theme.spacing['2'],
      backgroundColor: theme.colors.ink,
      borderColor: theme.colors.ink,
    },
    scrollContent: {
      paddingTop: theme.spacing['3'] + theme.spacing['0.5'],
      paddingHorizontal: theme.layout.screenPaddingH,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      columnGap: theme.layout.gridGap,
      rowGap: theme.layout.gridRowGap,
    },
    cellImage: {
      aspectRatio: theme.aspectRatio.product,
      width: '100%',
      backgroundColor: theme.colors.placeholderBg,
    },
    cellImageInner: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    cellMeta: {
      marginTop: theme.spacing['2'],
    },
    cellTitle: {
      marginTop: theme.spacing['0.5'],
    },
    cellPriceRow: {
      flexDirection: 'row',
      alignItems: 'baseline',
      gap: theme.spacing['1.5'],
      marginTop: theme.spacing['1'],
    },
    emptyWrap: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: theme.spacing['10'],
    },
    emptyTitle: {
      marginTop: theme.spacing['6'],
      marginBottom: theme.spacing['3'],
      textAlign: 'center',
    },
    emptyBody: {
      textAlign: 'center',
      marginBottom: theme.spacing['8'],
    },
    scrim: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: theme.colors.scrim,
    },
    filterSheetWrap: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: theme.colors.canvas,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.colors.ink,
    },
  });

export type PLPStyles = ReturnType<typeof buildPLPStyles>;
