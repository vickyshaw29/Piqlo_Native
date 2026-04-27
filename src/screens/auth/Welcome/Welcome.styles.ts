import { StyleSheet } from 'react-native';

import type { Theme } from '@/theme';

export const buildWelcomeStyles = (
  theme: Theme,
  insetTop: number,
  insetBottom: number,
) =>
  StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.colors.canvas,
    },
    hero: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    heroImage: {
      width: '100%',
      height: '100%',
    },
    coolOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    scrimTop: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '35%',
    },
    scrimBottom: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '55%',
    },
    copyBlock: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      paddingTop: insetTop + theme.spacing['5'],
      paddingHorizontal: theme.layout.screenPaddingH,
    },
    eyebrowRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing['1.5'],
      marginBottom: theme.spacing['5'],
    },
    headline: {
      marginBottom: theme.spacing['3'],
    },
    ctaBlock: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      paddingHorizontal: theme.layout.screenPaddingH,
      paddingBottom: insetBottom + theme.spacing['5'],
      paddingTop: theme.spacing['20'],
    },
    ctaRow: {
      flexDirection: 'row',
      gap: theme.spacing['2'],
    },
    ctaButton: {
      flex: 1,
      height: theme.spacing['14'],
    },
  });
