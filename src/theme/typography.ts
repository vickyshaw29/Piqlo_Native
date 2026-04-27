import { Platform, type TextStyle } from 'react-native';

export const fontFamily = {
  sans: Platform.select({
    ios: 'SF Pro Text',
    android: 'Roboto',
    default: 'System',
  }) as string,
  display: Platform.select({
    ios: 'SF Pro Display',
    android: 'Roboto',
    default: 'System',
  }) as string,
  editorial: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'serif',
  }) as string,
  mono: Platform.select({
    ios: 'SF Mono',
    android: 'RobotoMono-Regular',
    default: 'monospace',
  }) as string,
};

export interface TypographyVariantStyle extends TextStyle {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  fontWeight: TextStyle['fontWeight'];
  letterSpacing: number;
  textTransform?: TextStyle['textTransform'];
}

const display = (
  size: number,
  lineHeight: number,
  weight: TextStyle['fontWeight'],
  tracking: number,
): TypographyVariantStyle => ({
  fontFamily: fontFamily.display,
  fontSize: size,
  lineHeight,
  fontWeight: weight,
  letterSpacing: tracking,
});

const editorial = (
  size: number,
  lineHeight: number,
  weight: TextStyle['fontWeight'],
  tracking: number,
): TypographyVariantStyle => ({
  fontFamily: fontFamily.editorial,
  fontSize: size,
  lineHeight,
  fontWeight: weight,
  letterSpacing: tracking,
});

const sans = (
  size: number,
  lineHeight: number,
  weight: TextStyle['fontWeight'],
  tracking: number,
  upper = false,
): TypographyVariantStyle => ({
  fontFamily: fontFamily.sans,
  fontSize: size,
  lineHeight,
  fontWeight: weight,
  letterSpacing: tracking,
  ...(upper ? { textTransform: 'uppercase' as const } : {}),
});

const mono = (
  size: number,
  lineHeight: number,
  weight: TextStyle['fontWeight'],
): TypographyVariantStyle => ({
  fontFamily: fontFamily.mono,
  fontSize: size,
  lineHeight,
  fontWeight: weight,
  letterSpacing: 0,
});

export const typography = {
  displayXXL: editorial(64, 64, '600', -2.0),
  displayXL: display(48, 52, '600', -1.5),
  displayL: display(36, 40, '600', -1.0),
  displayM: display(28, 32, '600', -0.5),

  editorial: editorial(32, 40, '400', -0.5),
  editorialM: editorial(26, 30, '400', -0.3),

  headingL: sans(22, 28, '600', -0.3),
  headingM: sans(18, 24, '600', -0.2),
  headingS: sans(15, 20, '600', 0),

  bodyL: sans(16, 24, '400', 0),
  bodyM: sans(14, 20, '400', 0),
  bodyS: sans(12, 16, '400', 0),
  bodyXS: sans(10, 14, '400', 0),

  eyebrowL: sans(13, 16, '500', 1.5, true),
  eyebrowM: sans(11, 14, '500', 1.4, true),
  eyebrowS: sans(10, 14, '400', 1.6, true),
  eyebrowXS: sans(9, 12, '400', 1.2, true),
  linkS: sans(11, 16, '400', 0.4),
  chipLabel: sans(11, 14, '500', 0.4),

  labelL: sans(14, 18, '600', 0.5, true),
  labelM: sans(12, 16, '600', 0.5, true),
  labelS: sans(11, 14, '600', 0.4, true),

  priceL: sans(18, 22, '500', 0),
  priceM: sans(14, 18, '500', 0),
  priceS: sans(12, 16, '500', 0),
  priceStrike: {
    ...sans(13, 18, '400', 0),
    textDecorationLine: 'line-through' as const,
  },
  priceSale: sans(18, 22, '600', 0),

  mono: mono(13, 18, '400'),
} as const;

export type TypographyVariant = keyof typeof typography;
