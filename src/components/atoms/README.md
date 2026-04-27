# src/components/atoms

Single-purpose primitives. No business logic, no domain awareness, no data fetching. Theme tokens only. Anchored to `../../../Piqlo_v2_Design/04_component_anatomy.md`.

## Atoms (12)

| File | Purpose | Reference |
|---|---|---|
| `Screen.tsx` | SafeArea + Keyboard + StatusBar shell. Honors safe area, supports scroll/no-scroll, optional bottom-bar slot. | SSENSE all screens |
| `Text.tsx` | Themed text wrapper. Variant + color + alignment via tokens. | SSENSE typography hierarchy |
| `Pressable.tsx` | AnimatedPressable + spring scale + haptic. Default scale 0.97 with `spring.press`. Required for every tap target. | CLAUDE.md hard rule |
| `Icon.tsx` | Phosphor icon wrapper. Memoized. Accepts color token or hex. | Phosphor regular weight |
| `Image.tsx` | FastImage with placeholder, fade-in, aspect ratio token. | SSENSE/Burberry product shots |
| `Divider.tsx` | Hairline divider (horizontal or vertical), color + inset + marginY tokens. | Universal hairline |
| `Skeleton.tsx` | Reanimated shimmer rect. Replaces all spinners (CLAUDE.md). | Per CLAUDE.md no spinners |
| `Badge.tsx` | Pill or dot, count with max overflow ("99+"). | SSENSE bag count |
| `Chip.tsx` | Pressable pill with optional close X, leading icon, selected state. | SSENSE filter pills |
| `Swatch.tsx` | Color circle with selected ring and disabled strikethrough. | Burberry color picker |
| `PriceTag.tsx` | Price stack with sale red + strikethrough original + discount %. INR by default. | Grailed sale pattern |
| `Avatar.tsx` | Circle image with initials fallback, optional ring. | Universal |

## Conventions

- Named exports only (no `default`).
- TypeScript Props interface co-located, exported, suffixed `Props`.
- All styling via `StyleSheet.create` plus theme-derived inline objects (no raw inline styles in JSX).
- Every interactive element passes `accessibilityRole` and `accessibilityLabel`.
- Every Pressable uses the `Pressable` atom (not RN Pressable directly) so the spring + haptic pass is consistent.
- Files stay under 300 lines.

## Adding an atom

1. Confirm it cannot be expressed as a molecule (composition of existing atoms).
2. Add an anatomy entry in `Piqlo_v2_Design/04_component_anatomy.md` before writing code.
3. Follow the file template (Props interface above export, named export, no default).
4. Add a section to this README and an entry in `index.ts`.
