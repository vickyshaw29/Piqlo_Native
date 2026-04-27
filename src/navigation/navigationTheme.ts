import { DarkTheme, DefaultTheme, type Theme as NavTheme } from '@react-navigation/native';

import type { Theme } from '@/theme';

export const buildNavTheme = (theme: Theme): NavTheme => {
  const base = theme.scheme === 'dark' ? DarkTheme : DefaultTheme;
  return {
    ...base,
    dark: theme.scheme === 'dark',
    fonts: base.fonts,
    colors: {
      ...base.colors,
      primary: theme.colors.ink,
      background: theme.colors.canvas,
      card: theme.colors.canvas,
      text: theme.colors.ink,
      border: theme.colors.line,
      notification: theme.colors.sale,
    },
  };
};
