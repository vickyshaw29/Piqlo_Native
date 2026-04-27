import { StyleSheet, type ViewStyle, type TextStyle } from 'react-native';

import type { Theme } from '@/theme';
import type { ColorKey, TypographyVariant } from '@/theme';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'destructive'
  | 'inverted'
  | 'outlineInverse';
export type ButtonSize = 'sm' | 'md' | 'lg';

export const sizeMap: Record<ButtonSize, { height: number; px: number; variant: TypographyVariant }> = {
  sm: { height: 40, px: 16, variant: 'labelM' },
  md: { height: 48, px: 20, variant: 'labelL' },
  lg: { height: 56, px: 24, variant: 'labelL' },
};

export interface VariantStyle {
  bg: ColorKey | null;
  border: ColorKey | null;
  label: ColorKey;
}

export const variantMap: Record<ButtonVariant, VariantStyle> = {
  primary: { bg: 'ink', border: null, label: 'inkInverse' },
  secondary: { bg: 'canvas', border: 'ink', label: 'ink' },
  tertiary: { bg: 'canvas', border: null, label: 'ink' },
  destructive: { bg: 'error', border: null, label: 'inkInverse' },
  inverted: { bg: 'canvas', border: null, label: 'ink' },
  outlineInverse: { bg: null, border: 'inkInverse', label: 'inkInverse' },
};

export const buttonSheet = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});

export const buildContainer = (
  theme: Theme,
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
): ViewStyle => {
  const v = variantMap[variant];
  const s = sizeMap[size];
  return {
    height: s.height,
    paddingHorizontal: s.px,
    backgroundColor: v.bg ? theme.colors[v.bg] : 'transparent',
    borderColor: v.border ? theme.colors[v.border] : 'transparent',
    borderWidth: v.border ? 1 : 0,
    borderRadius: theme.radius.none,
    alignSelf: fullWidth ? 'stretch' : 'flex-start',
    minWidth: fullWidth ? undefined : 120,
  };
};

export const labelStyle = (variant: ButtonVariant): { color: ColorKey; variant: TypographyVariant } => ({
  color: variantMap[variant].label,
  variant: 'labelL',
});

export const tertiaryUnderline: TextStyle = {
  textDecorationLine: 'underline',
};
