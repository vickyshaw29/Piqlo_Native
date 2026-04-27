# Figma handoff

Native `.fig` is Figma's proprietary, undocumented format — only Figma's app can produce it. So "Figma version" means landing the wireframes as native, editable Figma frames using one of three paths.

Ranked by fidelity and editability:

## Path 1 — html.to.design plugin (recommended, most editable)

The community plugin `html.to.design` reads HTML/CSS and produces native Figma layers with editable text, fills, strokes, and auto-layout where it can be inferred. It is the closest thing to a "convert HTML to Figma" button.

1. Open Figma → New file → top-right `+` next to plugins → search `html.to.design` → install.
2. Run the plugin: Resources → Plugins → html.to.design → Run.
3. Drop `Piqlo_iOS_Wireframes_Standalone.html` into the plugin window (or paste its contents).
4. Plugin imports each frame as a native Figma frame. Pixel-perfect for everything except the JSX-rendered scroll regions, which it flattens to a single image — that's an unavoidable limit of the plugin.
5. Free tier is rate-limited; paid tier is ~$10/month if you import frequently.

Pros: editable text, real fills, real frames.
Cons: scroll regions and Babel-transformed children may flatten to bitmaps.

## Path 2 — Frames SVG (universal, native vectors)

Drag `Piqlo_Frames.svg` into a Figma file. Figma imports SVG natively as editable groups: rectangles, lines, paths, text. Every frame lands as a `<g>` group; hierarchy preserved.

1. Open Figma → New file.
2. Drag `Piqlo_Frames.svg` into the canvas.
3. Each frame appears as a group with the artboard id (a1 through h3). Outline panel reads the labels from the `<title>` tags.
4. Select All → Right click → `Frame selection` to convert each group into a Figma frame for proper auto-layout work later.

Pros: 100% offline, no plugin, Figma reads SVG natively, every shape stays editable.
Cons: text is rendered as `<text>` elements — Figma keeps them editable but font fallback can shift if the system doesn't have SF Pro / New York installed. Set the file's default fonts to `SF Pro Display`/`SF Pro Text`/`New York` after import (Inter as Android fallback).

## Path 3 — Print-PDF (lowest-fidelity fallback)

`Piqlo_Wireframes_Print.html` is laid out as a single 393pt-wide column with `page-break-inside: avoid` per frame. Open in Chrome → Cmd+P → Save as PDF → A4 portrait. Each frame becomes one PDF page. Drag the PDF into Figma — it lands as flattened images. Editable as positions and order, but text is no longer editable.

Use this only if Paths 1 and 2 are unavailable.

## Font setup in Figma after import

Once frames are in Figma, set these as the file's default fonts (Text → font picker):

- `SF Pro Display` (display headings; falls back to `Inter` on systems without SF Pro)
- `SF Pro Text` (body, labels, captions)
- `New York` (editorial display, used on Welcome and Drop hero only)
- `SF Mono` (countdowns, order numbers)

If your team doesn't have SF Pro installed, swap to `Inter` for sans and `Source Serif 4` for editorial — both are free Google Fonts and visually close.

## Color styles

Create these as Figma color styles in the imported file (Styles panel → New color style):

| Style name | Hex |
|---|---|
| `ink` | `#0A0A0A` |
| `inkMuted` | `#5A5A5A` |
| `inkFaint` | `#9A9A9A` |
| `canvas` | `#FFFFFF` |
| `surfaceMuted` | `#FAFAFA` |
| `line` | `#E5E5E5` |
| `chipFill` | `#F2F2F2` |
| `sale` | `#D62828` |
| `success` | `#1A8A4F` |
| `error` | `#C62828` |
| `accentSoft` | `#FFE7DC` |
| `placeholderBg` | `#EFEAE3` |
| `placeholderFigure` | `#2A2826` |

Apply these styles to imported shapes. Once the styles are in place, swapping all rules at once becomes a single click.

## Type styles

Mirror the type scale from `PIQLO_DESIGN_SYSTEM.md` § 4 as Figma text styles. The set the team uses most:

- `displayXL · 48/52 · 600 · -1.5pt · sentence`
- `displayM · 28/32 · 600 · -0.5pt · sentence`
- `headingL · 22/28 · 600 · -0.3pt · sentence`
- `bodyM · 14/20 · 400 · 0 · sentence`
- `eyebrowL · 13/16 · 500 · +1.5pt · UPPER`
- `eyebrowM · 11/14 · 500 · +1.2pt · UPPER`
- `labelL · 14/18 · 600 · +0.5pt · UPPER`
- `priceL · 18/22 · 500 · 0 · monospace fallback OK`
- `priceSale · 18/22 · 600 · 0 · `sale` color`

## After import: structure the file

Recommended Figma file structure once imported:

```
PIQLO · iOS · v0.1
├─ Cover
├─ 00 · Brand & Tokens (color styles, type styles, primitives)
├─ 01 · Auth + Onboarding (A1–A10)
├─ 02 · Home (B1–B6)
├─ 03 · Shop & PDP (C1–C9)
├─ 04 · Search (D1–D3)
├─ 05 · Wishlist (E1–E3)
├─ 06 · Bag & Checkout (F1–F8)
├─ 07 · Account (G1–G10)
├─ 08 · Look Builder (H1–H3, v2)
└─ 09 · Components (atoms / molecules / organisms)
```

One Figma page per flow letter. Components page later, once we lift recurring elements (Button, ProductCard, CartRow, FilterSheet, etc.) into proper components with auto-layout and variants.

## Files in this folder relevant to handoff

- `Piqlo_iOS_Wireframes_Standalone.html` — for Path 1 (plugin) and for browser preview.
- `Piqlo_Frames.svg` — for Path 2 (Figma drag-drop).
- `Piqlo_Wireframes_Print.html` — for Path 3 (PDF fallback).
- `PIQLO_DESIGN_SYSTEM.md` — token + screen spec, source of truth for typography and color decisions inside Figma.
