import { palette } from './palette';

export interface Colors {
  canvas: string;
  surface: string;
  surfaceMuted: string;
  surfaceSunken: string;
  ink: string;
  inkMuted: string;
  inkFaint: string;
  inkInverse: string;
  line: string;
  lineStrong: string;
  chipFill: string;
  chipFillStrong: string;
  chipBorder: string;
  sale: string;
  saleStrike: string;
  success: string;
  warn: string;
  error: string;
  brand: string;
  brandInverse: string;
  accentSoft: string;
  accentSoftInk: string;
  overlay: string;
  overlayLight: string;
  photoTint: string;
  scrim: string;
  progressTrack: string;
  progressFill: string;
  placeholderBg: string;
  placeholderFigure: string;
}

export const lightColors: Colors = {
  canvas: palette.white,
  surface: palette.white,
  surfaceMuted: palette.gray50,
  surfaceSunken: palette.gray100,
  ink: palette.black,
  inkMuted: palette.gray600,
  inkFaint: palette.gray400,
  inkInverse: palette.white,
  line: palette.gray200,
  lineStrong: palette.black,
  chipFill: palette.gray150,
  chipFillStrong: palette.black,
  chipBorder: palette.gray200,
  sale: palette.saleLight,
  saleStrike: palette.gray400,
  success: palette.successLight,
  warn: palette.warnLight,
  error: palette.errorLight,
  brand: palette.black,
  brandInverse: palette.white,
  accentSoft: palette.accentSoftLight,
  accentSoftInk: palette.accentSoftInkLight,
  overlay: palette.overlayLight,
  overlayLight: palette.glassLight,
  photoTint: palette.photoTintLight,
  scrim: palette.scrim,
  progressTrack: palette.progressTrackLight,
  progressFill: palette.successLight,
  placeholderBg: palette.placeholderBgLight,
  placeholderFigure: palette.placeholderFigureLight,
};

export const darkColors: Colors = {
  canvas: palette.black,
  surface: palette.gray950,
  surfaceMuted: palette.gray900,
  surfaceSunken: palette.gray800,
  ink: palette.gray50,
  inkMuted: palette.gray300,
  inkFaint: palette.gray500,
  inkInverse: palette.black,
  line: palette.gray800,
  lineStrong: palette.gray50,
  chipFill: palette.gray850,
  chipFillStrong: palette.gray50,
  chipBorder: palette.gray800,
  sale: palette.saleDark,
  saleStrike: palette.gray500,
  success: palette.successDark,
  warn: palette.warnDark,
  error: palette.errorDark,
  brand: palette.gray50,
  brandInverse: palette.black,
  accentSoft: palette.accentSoftDark,
  accentSoftInk: palette.accentSoftInkDark,
  overlay: palette.overlayDark,
  overlayLight: palette.glassDark,
  photoTint: palette.photoTintDark,
  scrim: palette.scrim,
  progressTrack: palette.progressTrackDark,
  progressFill: palette.successDark,
  placeholderBg: palette.placeholderBgDark,
  placeholderFigure: palette.placeholderFigureDark,
};

export type ColorKey = keyof Colors;
