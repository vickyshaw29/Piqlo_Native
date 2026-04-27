# src/theme

Design tokens and theme provider. The single source of truth for visual decisions. Anchored to the canonical spec in `../../../Piqlo_v2_Design/03_design_tokens.md`.

## Hard rule

No raw hex value lives outside `palette.ts`. Every color used in the app must be referenced through a token in `colors.ts` (which composes the palette into semantic light/dark roles). Components access tokens via `useTheme()`.

## Files

- `palette.ts` — raw color values. Black, white, the gray scale, semantic primaries (sale, success, warn, error). Add new hexes here, never inline.
- `colors.ts` — semantic color roles (`canvas`, `ink`, `surface`, `chipFill`, `sale`, etc.) for both light and dark modes. The `Colors` interface enforces parity between schemes.
- `typography.ts` — type scale (`displayXL` through `mono`). Each variant returns a complete `TextStyle` object including font, size, line height, weight, tracking, and uppercase flag.
- `spacing.ts` — 4pt spacing grid, radius scale, layout constants, aspect ratios, hit slop, min tap size.
- `shadows.ts` — elevation tokens (`hairline`, `sticky`, `sheet`, `toast`). Premium fashion uses very subtle elevation; never reach for big drop shadows.
- `motion.ts` — duration, easing, spring presets, scale presets, opacity presets, blur radius, tracking, stagger.
- `gradients.ts` — light + dark gradient stops for photo overlays, shimmer, ink fade.
- `icons.ts` — phosphor icon size and weight scales.
- `zIndex.ts` — layering order (base, sticky, header, tab bar, toast, sheet, modal, overlay).
- `focus.ts` — focus ring spec for accessibility.
- `ThemeContext.tsx` — `ThemeProvider` plus `useTheme()` hook. Resolves system color scheme by default, can be overridden via `forceScheme` prop.
- `index.ts` — barrel export. Always import from `'@/theme'`, not individual files.

## Usage

```tsx
import { useTheme } from '@/theme';

const Component = () => {
  const theme = useTheme();
  return <View style={{ backgroundColor: theme.colors.canvas }} />;
};
```

## Adding a new token

If a value isn't in the spec yet, propose an addition in `Piqlo_v2_Design/03_design_tokens.md` first, then mirror the change here. Do not hardcode.
