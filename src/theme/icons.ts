export const iconSize = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 32,
} as const;

export type IconSize = typeof iconSize;
export type IconSizeKey = keyof IconSize;

export const iconWeight = {
  thin: 'thin',
  light: 'light',
  regular: 'regular',
  bold: 'bold',
  fill: 'fill',
  duotone: 'duotone',
} as const;

export type IconWeight = typeof iconWeight;
export type IconWeightKey = keyof IconWeight;
