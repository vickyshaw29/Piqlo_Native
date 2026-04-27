import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';

import { lightColors, darkColors, type Colors } from './colors';
import { lightGradients, darkGradients } from './gradients';
import { iconSize, iconWeight } from './icons';
import {
  duration,
  easing,
  spring,
  scale,
  opacity,
  blurRadius,
  tracking,
  stagger,
  skeleton,
  sharedTransition,
} from './motion';
import { palette } from './palette';
import { shadows, elevation } from './shadows';
import { spacing, radius, layout, aspectRatio, hitSlop, hitSlopRow, minTapSize } from './spacing';
import { typography, fontFamily } from './typography';
import { zIndex } from './zIndex';

export interface Theme {
  colors: Colors;
  gradients: typeof lightGradients;
  palette: typeof palette;
  type: typeof typography;
  fontFamily: typeof fontFamily;
  spacing: typeof spacing;
  radius: typeof radius;
  layout: typeof layout;
  aspectRatio: typeof aspectRatio;
  hitSlop: typeof hitSlop;
  hitSlopRow: typeof hitSlopRow;
  minTapSize: number;
  shadows: typeof shadows;
  elevation: typeof elevation;
  motion: {
    duration: typeof duration;
    easing: typeof easing;
    spring: typeof spring;
    scale: typeof scale;
    opacity: typeof opacity;
    blurRadius: typeof blurRadius;
    tracking: typeof tracking;
    stagger: typeof stagger;
    skeleton: typeof skeleton;
    sharedTransition: typeof sharedTransition;
  };
  iconSize: typeof iconSize;
  iconWeight: typeof iconWeight;
  zIndex: typeof zIndex;
  scheme: 'light' | 'dark';
}

const buildTheme = (scheme: 'light' | 'dark'): Theme => ({
  colors: scheme === 'dark' ? darkColors : lightColors,
  gradients: scheme === 'dark' ? darkGradients : lightGradients,
  palette,
  type: typography,
  fontFamily,
  spacing,
  radius,
  layout,
  aspectRatio,
  hitSlop,
  hitSlopRow,
  minTapSize,
  shadows,
  elevation,
  motion: {
    duration,
    easing,
    spring,
    scale,
    opacity,
    blurRadius,
    tracking,
    stagger,
    skeleton,
    sharedTransition,
  },
  iconSize,
  iconWeight,
  zIndex,
  scheme,
});

export const lightTheme: Theme = buildTheme('light');
export const darkTheme: Theme = buildTheme('dark');

const ThemeContext = createContext<Theme>(lightTheme);

export interface ThemeProviderProps {
  children: React.ReactNode;
  forceScheme?: 'light' | 'dark';
}

export const ThemeProvider = ({ children, forceScheme }: ThemeProviderProps) => {
  const systemScheme = useColorScheme();
  const scheme: 'light' | 'dark' = forceScheme ?? (systemScheme === 'dark' ? 'dark' : 'light');
  const value = useMemo(() => (scheme === 'dark' ? darkTheme : lightTheme), [scheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): Theme => useContext(ThemeContext);
