export const palette = {
  white: '#FFFFFF',
  black: '#0A0A0A',
  trueBlack: '#000000',

  gray50: '#FAFAFA',
  gray100: '#F4F4F4',
  gray150: '#F2F2F2',
  gray200: '#E5E5E5',
  gray300: '#C4C4C4',
  gray400: '#9A9A9A',
  gray500: '#7A7A7A',
  gray600: '#5A5A5A',
  gray700: '#3A3A3A',
  gray800: '#252525',
  gray850: '#1F1F1F',
  gray900: '#1C1C1C',
  gray950: '#141414',

  saleLight: '#D62828',
  saleDark: '#FF5C5C',

  successLight: '#1A8A4F',
  successDark: '#4ADE80',

  warnLight: '#B8860B',
  warnDark: '#F59E0B',

  errorLight: '#C62828',
  errorDark: '#F87171',

  accentSoftLight: '#FFE7DC',
  accentSoftDark: '#3A1F14',
  accentSoftInkLight: '#5A2E1A',
  accentSoftInkDark: '#FFE7DC',

  placeholderBgLight: '#EFEAE3',
  placeholderBgDark: '#1A1815',
  placeholderFigureLight: '#2A2826',
  placeholderFigureDark: '#3A3735',

  progressTrackLight: '#F0F0F0',
  progressTrackDark: '#2A2A2A',

  overlayLight: 'rgba(10, 10, 10, 0.72)',
  overlayDark: 'rgba(0, 0, 0, 0.82)',
  glassLight: 'rgba(255, 255, 255, 0.92)',
  glassDark: 'rgba(20, 20, 20, 0.92)',
  photoTintLight: 'rgba(0, 0, 0, 0.18)',
  photoTintDark: 'rgba(0, 0, 0, 0.36)',
  scrim: 'rgba(0, 0, 0, 0.4)',
} as const;

export type Palette = typeof palette;
export type PaletteKey = keyof Palette;
