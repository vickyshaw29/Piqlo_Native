# Piqlo v2 — Master Design System

This is the canonical, end-to-end design system for the Piqlo iOS app. It supersedes every earlier doc in this folder. Older numbered docs (00–06) remain as historical research; this file is the source of truth.

It is built from a forensic walk of five Mobbin Premium references — SSENSE, Burberry, Farfetch, Grailed, HBX — with the SSENSE app set as the aesthetic ceiling and Burberry as the warmth floor. Premium does not mean "more features." Premium means surgical typography, restrained color, photography that breathes, and micro-details a casual observer will not notice but a serious shopper will feel.

The doc is opinionated. It tells you what to build, what to drop, and which detail breaks the spell if you skip it. It exists so a designer or an engineer can ship the app without taste calls.

---

## 1. Brand DNA

Piqlo is a premium menswear brand-direct app for India. The shopper buys ₹3,000–₹50,000 garments. The aesthetic ceiling is SSENSE. The warmth floor is Burberry. The anti-pattern is Myntra/Ajio/Tata CLiQ — the fast-fashion density and discount-shouting that makes Indian e-commerce feel cheap.

Positioning ladders, anchored to specific Mobbin references:

| Trait | Anchor | Piqlo |
|---|---|---|
| Editorial restraint | SSENSE | Adopt verbatim |
| Heritage warmth + accordion PDP | Burberry | Adopt verbatim |
| Soft promo accents + serif body | Farfetch | Adopt the peach pill, skip the serif body |
| Sale price stack + authentication badge | Grailed | Adopt the price stack as a first-class atom; adopt the badge for verified items |
| Loyalty tiers + free-ship progress + body-type size finder | HBX | Adopt all three, rebrand Pro → Atelier |

Anything that does not appear in one of those five references appears here only because the audit confirmed it makes the app NOT feel like normal cloth shopping. The seven Piqlo originals (Style DNA quiz, body-type profile + per-PDP FitHint, Atelier Tier loyalty, Drop Calendar, Look-builder, editorial moments via dedicated template, Order-Complete calm) are scoped honestly: which ship in v1, which ship in v2.

| Original | v1 / v2 | Reason |
|---|---|---|
| Atelier Tier (visual only, all users Silver) | v1 | Aspiration is part of the brand; backend wiring waits |
| FitHint strip on PDP | v1 | Fed by a 3-question body-type onboarding step |
| Style DNA quiz | v1 | 6 binary cards; trivial to wire |
| Order-Complete calm | v1 | Pure design discipline, no backend |
| Drop Calendar | v2 | Needs editorial production calendar |
| Editorial template (Drop landing, Lookbook, Designer spotlight) | v1 (one cover hero), v2 (full lookbook) | Ship one cover at launch |
| Look-builder | v2 | Big UX, needs ML for suggestion |

---

## 2. Brand voice and language rules

**Tone:** confident, calm, considered. Never breathless, never urgent, never ironic.

**Casing law (memorize this):**

| Casing | Where |
|---|---|
| ALL CAPS | Top nav, bottom tabs, eyebrows, button labels, prices, badges, section headers, designer/brand names |
| Sentence case | Product titles, descriptions, body, marketing copy |
| Title Case | Personal names only (user profile) |

**Currency**: `₹3,499` with `₹` prefix. No decimals on whole rupees. No spaces. Indian grouping (`₹1,29,999`) for amounts above one lakh.

**Dates**: `26 Apr 2026` (D Mmm YYYY). Order timestamps include time as `26 Apr 2026 · 11:37`.

**Vocabulary:** `Add to bag` not `cart`. `Wishlist` not `Saved` or `Favorites`. `Atelier` not `Pro` or `Premium`. `Designer` not `Brand` for fashion houses. `Shipping` not `Delivery`. `Size` not `Fit` (fit refers to the FitHint feature only).

**Forbidden glyphs:** double hyphens (`--`), em dashes used as bullets, emoji, exclamation marks, ellipsis as punctuation (`...`). Use a real em dash (`—`) for asides, a colon (`:`) for emphasis. Never ALL CAPS body copy.

---

## 3. Foundation: color

All hex values live ONLY in `src/theme/palette.ts`. No component knows about hex.

### Light mode

| Token | Value | Use | Reference |
|---|---|---|---|
| `canvas` | `#FFFFFF` | Default screen background | SSENSE |
| `surface` | `#FFFFFF` | Cards, sheets, modals | SSENSE |
| `surfaceMuted` | `#FAFAFA` | Sticky headers, list bg | SSENSE |
| `surfaceSunken` | `#F4F4F4` | Skeleton, idle field | SSENSE |
| `ink` | `#0A0A0A` | Primary text (avoids harsh `#000`) | SSENSE |
| `inkMuted` | `#5A5A5A` | Secondary text | SSENSE |
| `inkFaint` | `#9A9A9A` | Tertiary, placeholders, struck price | Grailed |
| `inkInverse` | `#FFFFFF` | Text on dark | Universal |
| `line` | `#E5E5E5` | Hairline | Universal |
| `lineStrong` | `#0A0A0A` | Active divider | Burberry segmented |
| `chipFill` | `#F2F2F2` | Filter pill, idle chip | SSENSE |
| `chipFillStrong` | `#0A0A0A` | Selected chip | SSENSE |
| `sale` | `#D62828` | Sale price | Grailed |
| `saleStrike` | `#9A9A9A` | Strikethrough | Grailed |
| `success` | `#1A8A4F` | Validation, free-ship fill | Burberry, HBX |
| `warn` | `#B8860B` | Low stock | Generic |
| `error` | `#C62828` | Form error | Universal |
| `brand` | `#0A0A0A` | Wordmark | Piqlo |
| `accentSoft` | `#FFE7DC` | Peach offer banner | Farfetch |
| `accentSoftInk` | `#5A2E1A` | Ink on peach | Farfetch derived |
| `overlay` | `rgba(10,10,10,0.72)` | Sheet scrim | Universal |
| `overlayLight` | `rgba(255,255,255,0.92)` | Glass on photo | Burberry editorial |
| `photoTint` | `rgba(0,0,0,0.18)` | Photo darken for legibility | Burberry, Farfetch |
| `progressTrack` | `#F0F0F0` | Free-ship + tier track | HBX |
| `progressFill` | `#1A8A4F` | Progress fill | HBX |
| `placeholderBg` | `#EFEAE3` | Photography placeholder seamless backdrop (warm gray) | Piqlo |
| `placeholderFigure` | `#2A2826` | Abstract figure block on placeholder | Piqlo |

### Dark mode

| Token | Value |
|---|---|
| `canvas` | `#0A0A0A` |
| `surface` | `#141414` |
| `surfaceMuted` | `#1C1C1C` |
| `surfaceSunken` | `#252525` |
| `ink` | `#FAFAFA` |
| `inkMuted` | `#A8A8A8` |
| `inkFaint` | `#6A6A6A` |
| `line` | `#2A2A2A` |
| `lineStrong` | `#FAFAFA` |
| `chipFill` | `#1F1F1F` |
| `chipFillStrong` | `#FAFAFA` |
| `sale` | `#FF5C5C` |
| `success` | `#4ADE80` |
| `accentSoft` | `#3A1F14` |
| `progressFill` | `#4ADE80` |
| `placeholderBg` | `#1A1815` |
| `placeholderFigure` | `#3A3735` |

### Color discipline

Three rules that are non-negotiable:
- The only sustained green in the app is the `success`/`progressFill` tone. Never decorative.
- The only red in the app is `sale`/`error`. Never headline color.
- The only non-monochrome fill is the peach offer banner. Anywhere else, ban it.

If a designer wants a fourth color anywhere, the answer is no.

---

## 4. Foundation: typography

### Families

```ts
fontFamily = {
  sans:      { ios: 'SF Pro Text',    android: 'Inter',         default: 'System' },
  display:   { ios: 'SF Pro Display', android: 'Inter',         default: 'System' },
  editorial: { ios: 'New York',       android: 'Source Serif 4', default: 'serif' },
  mono:      { ios: 'SF Mono',        android: 'JetBrains Mono', default: 'monospace' },
}
```

`editorial` is reserved for one place at launch: the Drop landing hero (and one Welcome variant if we choose). Never anywhere else. Adding it to a CTA breaks the system.

### Type scale (memorize these)

The scale is built so hierarchy is achieved through **size + casing**, not weight. Most text is regular `400`. Weight `500–600` is reserved for display, eyebrows, labels, and prices. Tracking is in pt.

| Variant | Size | LH | Weight | Tracking | Casing | Use |
|---|---|---|---|---|---|---|
| `displayXXL` | 64 | 64 | 600 | -2.0 | Sentence | Welcome serif hero, Drop hero |
| `displayXL` | 48 | 52 | 600 | -1.5 | Sentence | Onboarding hero |
| `displayL` | 36 | 40 | 600 | -1.0 | Sentence | Editorial hero |
| `displayM` | 28 | 32 | 600 | -0.5 | Sentence | Page title |
| `headingL` | 22 | 28 | 600 | -0.3 | Sentence | Card / sheet title |
| `headingM` | 18 | 24 | 600 | -0.2 | Sentence | Subsection title |
| `headingS` | 15 | 20 | 600 | 0 | Sentence | Group title |
| `bodyL` | 16 | 24 | 400 | 0 | Sentence | Long-form body |
| `bodyM` | 14 | 20 | 400 | 0 | Sentence | Default body |
| `bodyS` | 12 | 16 | 400 | 0 | Sentence | Caption |
| `eyebrowL` | 13 | 16 | 500 | +1.5 | UPPER | Section eyebrow, designer name |
| `eyebrowM` | 11 | 14 | 500 | +1.2 | UPPER | Top nav, tab bar |
| `eyebrowS` | 10 | 12 | 500 | +1.0 | UPPER | Tab bar tiny, badge inner |
| `labelL` | 14 | 18 | 600 | +0.5 | UPPER | Primary CTA |
| `labelM` | 12 | 16 | 600 | +0.5 | UPPER | Secondary CTA, chip |
| `labelS` | 11 | 14 | 600 | +0.4 | UPPER | Tag, micro |
| `priceL` | 18 | 22 | 500 | 0 | — | PDP price |
| `priceM` | 14 | 18 | 500 | 0 | — | Card price |
| `priceS` | 12 | 16 | 500 | 0 | — | List row price |
| `priceStrike` | 13 | 18 | 400 | 0 | — | Strikethrough original |
| `priceSale` | 18 | 22 | 600 | 0 | — | Sale red price (PDP) |
| `mono` | 13 | 18 | 400 | 0 | — | Order numbers |
| `editorial` | 32 | 40 | 400 | -0.5 | Sentence | Drop landing (serif) |

### Italian-luxury typography rules

These are the moves that separate a premium app from a competent one:

1. **Negative tracking on display** (`-0.5pt` to `-2.0pt`). The tighter, the more luxurious. SSENSE display headlines feel painted-on for this reason.
2. **Generous positive tracking on caps** (`+1.0pt` to `+1.5pt`). Caps without tracking look claustrophobic.
3. **Line-height 1.0–1.1 on display** (the tight `64/64` ratio at `displayXXL` is intentional — designs feel taller without).
4. **Line-height 1.4–1.5 on body** (`14/20` at `bodyM` is the breath the eye needs).
5. **Never two display sizes on one screen.** One display, one heading, body. SSENSE never breaks this.
6. **Designer name above product title, not below.** Eyebrow caps, then sentence-case title. Never the other way.
7. **Prices always on their own line, never inlined with title.** SSENSE breaks this in PLP cards (price below image, designer below price); we keep that.
8. **No italics outside the editorial face.** Italicizing SF Pro looks Microsoft Word.

---

## 5. Foundation: spacing, radius, shadow

### Spacing (4-pt grid)

```ts
spacing = { '0':0, '0.5':2, '1':4, '1.5':6, '2':8, '3':12, '4':16, '5':20, '6':24, '7':28, '8':32, '10':40, '12':48, '14':56, '16':64, '20':80, '24':96 }
```

| Layout token | px | Where |
|---|---|---|
| `screenPadH` | 20 | Default screen horizontal padding |
| `screenPadHTight` | 16 | Bag, dense lists |
| `screenPadTop` | 12 | Below status bar |
| `screenPadBottom` | 16 | Above tab bar |
| `sectionGap` | 32 | Between sections |
| `stackGap` | 12 | Between stacked items |
| `inlineGap` | 8 | Inline gap |
| `itemGap` | 4 | Tight grouped items |
| `gridGutter` | 4 | PLP 3-col gutter (default mode) |
| `gridGutterRoomy` | 12 | PLP 2-col gutter (toggle) |
| `bottomCTAHeight` | 88 | Sticky CTA + safe area |
| `topNavHeight` | 48 | Top nav |
| `tabBarHeight` | 56 | Bottom tab bar |
| `sheetHandleArea` | 16 | Drag handle area |

### Aspect ratios

```ts
aspectRatio = {
  product: 3/4,        // PLP / PDP card
  productTall: 4/5,    // Editorial collection cover
  square: 1,           // Brand circle, thumb
  hero: 4/5,           // Editorial hero
  heroFull: 9/16,      // Drop landing
  banner: 16/9,
}
```

### Radius

```ts
radius = { none: 0, xs: 2, sm: 4, md: 8, lg: 12, xl: 16, pill: 999 }
```

Default everywhere is `0`. Sharp corners are the brand. Approved exceptions, no others:
- `xs` (2): material/color swatch.
- `sm` (4): skeleton corners only.
- `md` (8): toast / snackbar.
- `lg` (12): bottom-sheet TOP corners only.
- `xl` (16): rare full-bleed sheet decoration.
- `pill` (999): avatar, dot badge, pill-variant filter chip.

A button gets radius `0`. An input gets radius `0`. A card gets radius `0`. If you find yourself reaching for `4`, stop.

### Shadow

Premium = subtle. Never card-lift.

```ts
shadows = {
  none:     no shadow,
  hairline: 1px topBorder color=line + 0.04 opacity below shadow (used on sticky CTA top edge),
  sticky:   yOffset -2  · opacity 0.06 · radius 8  · used on sticky bottom bars while scrollable,
  sheet:    yOffset -4  · opacity 0.12 · radius 16 · bottom sheet,
  toast:    yOffset 4   · opacity 0.16 · radius 12,
}
```

Hairline is the workhorse. You will see it on sticky CTAs, between bag rows, and below input fields. Never use a thicker divider.

### Hit + accessibility

- Min tap area `44×44pt`.
- `hitSlop` expands without changing visual size.
- Focus ring `2pt`, offset `2pt`.
- Body text contrast ≥ 4.5:1 (`#9A9A9A` on white = 4.7:1, allowed; nothing fainter).

---

## 6. Foundation: motion

The scale of motion separates premium from generic. Snappy on press, slow on reveal, calm on celebration. Never bouncy except on heart-pop and add-to-bag.

### Tokens

```ts
duration = { instant: 80, fast: 160, base: 240, slow: 320, slower: 480, slowest: 720 }

easing = {
  standard:    bezier(0.4, 0, 0.2, 1),
  emphasized:  bezier(0.2, 0, 0, 1),       // entries
  decelerate:  bezier(0, 0, 0.2, 1),
  accelerate:  bezier(0.4, 0, 1, 1),       // exits
  inOutBack:   bezier(0.68, -0.55, 0.27, 1.55),  // celebration only
}

spring = {
  press:  { damping: 18, stiffness: 320, mass: 0.6 },
  sheet:  { damping: 22, stiffness: 280, mass: 0.8 },
  pop:    { damping: 12, stiffness: 380, mass: 0.5 },
  drift:  { damping: 30, stiffness: 180, mass: 1.0 },
}

scale = { press: 0.97, pressTight: 0.98, pressLoud: 0.95, pop: 1.12 }
```

### The 18 motion patterns Piqlo uses

1. **Press** — every Pressable: scale 1 → 0.97 with `spring.press` + `selection` haptic. Default applied via `Pressable` atom.
2. **Heart pop** — wishlist toggle: scale 1 → 1.12 → 1 with `spring.pop` + radial 60% white ring expanding 0 → 64pt over 240ms with ease-out, opacity 1 → 0. Haptic `medium`.
3. **Add to bag** — CTA label crossfades to a check icon for 320ms then back. Bag icon does single bounce (translateY 0 → -2 → 0 with `spring.pop`). Optional product mini-thumb flies from PDP image to the bag icon along a quadratic Bézier path over 480ms with `easing.emphasized` (Reanimated worklet).
4. **PDP hero parallax** — image translates up at 40% of scroll speed (factor `0.4`).
5. **Carousel snap** — Reanimated `useScrollViewOffset` + snap-to-interval. Active dot scale `1.0`, inactive `0.6`, animated via `interpolate`.
6. **Bottom sheet** — `@gorhom/bottom-sheet` opens with `spring.sheet`. Drag handle 36×4pt `inkFaint` pill, vertical pad 8pt.
7. **Filter sheet — staggered entry** — applied filters and section headers fade-in + slide up by 8pt with 30ms stagger.
8. **Sticky CTA elevation** — when content scrolls beneath, CTA gets `shadows.sticky`. Animates out over 200ms when scroll reaches bottom.
9. **Skeleton shimmer** — 1.4s loop, pauses offscreen via Reanimated worklet.
10. **Page transition** — React Navigation 7 `slide_from_right` with `spring.drift` for `transitionSpec`.
11. **Image fade-in** — FastImage `onLoad` triggers 240ms fade from 0 → 1.
12. **Tab change** — bottom tab bar active dot animates left/right with `spring.drift`. Label color `inkFaint` → `ink` crossfade.
13. **Free-ship progress** — width animates with `withTiming(percent, duration.slow, easing.standard)`. On threshold reach, bar pulses scale 1 → 1.02 → 1 once and copy crossfades from "Spend ₹X more" to "You unlocked free shipping".
14. **Drop countdown** — large numbers update via flip animation: rotateX 0 → 90 fade out, swap, 90 → 0 fade in, every second.
15. **Look reveal** — when adding 2nd/3rd garment to a Look, garments rearrange via Reanimated `Layout` with `spring.drift`.
16. **Order-Complete check** — ring draws on (`strokeDashoffset` interpolated) over 480ms with `easing.emphasized`, then check draws over 240ms. Held. No rotation, no bounce.
17. **Promo banner enter** — peach pill slides down from above the screen edge with parallax factor `0.6` over 320ms, ease-out.
18. **Toast lifecycle** — slide up 24pt + fade 0 → 1 over 240ms (entry, `easing.decelerate`); hold 3500ms; fade 1 → 0 + slide down 16pt over 200ms (exit, `easing.accelerate`).

### Haptic catalog

| Event | Haptic |
|---|---|
| Press a button | `selection` |
| Toggle wishlist | `medium` |
| Add to bag | `medium` |
| Stepper +/− | `selection` |
| Filter chip toggle | `selection` |
| OTP digit entered | `selection` (none on auto-submit) |
| Order placed | `success` notification haptic |
| Form error | `error` notification haptic |

---

## 7. Foundation: iconography

- **Library:** `phosphor-react-native`.
- **Default weight:** `regular` (1.5pt stroke equivalent).
- **Bold weight:** active states, primary CTAs.
- **Light weight:** editorial hero icons.
- **Sizes:** `xs 16 / sm 20 / md 24 / lg 28 / xl 32`. Default `md 24`.
- **Color:** inherits `ink` via prop.

Custom SVGs:
- `piqlo-mark` — wordmark.
- `authenticated-shield` — Authenticity badge (Grailed-inspired pill).
- `body-flat / body-average / body-round` — size finder illustrations (3 line drawings on `placeholderBg`).
- `tier-silver / tier-gold / tier-atelier` — Atelier loyalty tier icons.

---

## 8. Foundation: photography

This is the section most apps skip. Premium fashion lives or dies on photography rules.

### Aspect rules

| Context | Aspect | Notes |
|---|---|---|
| PLP product card | `3:4` | Full-bleed, no padding inside card |
| PDP hero | `3:4` | Full-bleed |
| PDP thumbnail | `1:1` | 56×56pt, 5–6 visible |
| Editorial hero | `4:5` | With white-text overlay bottom-left |
| Drop landing | `9:16` | Phone-aspect, full bleed |
| Brand circle | `1:1` | 64×64pt, on `placeholderBg` |
| Account avatar | `1:1` | 40×40pt initials fallback |

### Subject rules

- **Three-quarter or full-body framing** for product photography. No close-up flat-lays for hero.
- **Single subject.** No groups. The user is buying one piece.
- **Calm gaze or no face.** A model staring directly into the lens looks like Instagram, not luxury. Either three-quarter turn, or no head visible.
- **White or warm-gray seamless background.** No environments at launch. (Editorial story can override with location later.)

### Treatment rules

- **No filters.** Brand mood comes from styling and lighting, not from VSCO.
- **No drop shadows on photos.** Sharp edges only.
- **No rounded corners on photos.** Ever.
- **No overlay text on PLP photos.** Overlay is reserved for Editorial / Drop / Brand hero.
- **Photography placeholder for wireframes:** `#EFEAE3` warm-gray seamless backdrop with a single `#2A2826` abstract figure block centered (rectangular torso, no head detail). This makes wireframes read as photo without real images.

### Loading discipline

- Skeleton on first paint.
- FastImage 240ms fade-in once loaded.
- Never a blank white square.
- Never a spinner over a photo.
- Never a blurhash that doesn't match the final dominant color.

---

## 9. Atomic library — atoms

Atoms are 30–80 lines each. Single purpose. No business logic.

| # | Atom | Anatomy | Reference | States |
|---|---|---|---|---|
| 1 | `Screen` | SafeAreaView + KeyboardAvoidingView (iOS) + StatusBar config + scroll/no-scroll switch + `bottomBar` slot | SSENSE (all) | n/a |
| 2 | `Text` | RN Text wrapper, theme `variant` + `color` tokens | SSENSE | default |
| 3 | `Pressable` | Reanimated v4 spring 0.97 + haptic | CLAUDE.md | press / disabled |
| 4 | `Icon` | phosphor-react-native wrapper, custom registry for Piqlo glyphs | Phosphor | n/a |
| 5 | `Image` | FastImage + skeleton placeholder + 240ms fade-in | SSENSE white seamless | loading / loaded / error |
| 6 | `Divider` | Hairline (`StyleSheet.hairlineWidth`) | Universal | n/a |
| 7 | `Skeleton` | Shimmer rect on `surfaceSunken` | CLAUDE.md | shimmering / paused |
| 8 | `Badge` | dot · count · label variants | SSENSE bag count, Burberry red dot | with / without value |
| 9 | `Chip` | filter · applied · selectable · tag variants. Sharp corners. | SSENSE filter pill, Grailed | idle / selected / disabled |
| 10 | `Swatch` | Color circle + optional selected ring + sold-out strikethrough | Burberry color picker | idle / selected / disabled |
| 11 | `PriceTag` | default · sale (red + strike + %) · range variants | Grailed price stack | n/a |
| 12 | `Avatar` | Circle image with initials fallback on `chipFill` | Universal | with / without uri |
| 13 | `ProgressBar` | Linear `value/max/label`, animated fill | HBX free-ship | filling / complete / pulse |
| 14 | `Countdown` | `dd : hh : mm : ss` flip animation per tick | Piqlo | active / expired |
| 15 | `BodyTypeIcon` | Three illustrations + selected ring | HBX | idle / selected |

Each atom is theme-aware, accessibility-labeled, memoized.

---

## 10. Atomic library — molecules

| # | Molecule | Anatomy | Reference |
|---|---|---|---|
| 1 | `Button` | Pressable + label + optional icons. Variants `primary` (solid black), `secondary` (1pt outline), `tertiary` (naked text), `destructive`, `inverted`. Sizes `sm 40 / md 48 / lg 56`. Loading shows inline thin spinner without changing label width. | SSENSE / Burberry |
| 2 | `Input` | Eyebrow caps label + bottom-hairline field + helper / error / per-rule green-check list. Variants `default / password / phone / search`. | Burberry |
| 3 | `SearchBar` | Magnifier + placeholder + clear X. HBX variant adds `scan` icon. | SSENSE / HBX |
| 4 | `QuantityStepper` | -/+ chip controls + value, disabled at min/max, haptic per tap. | HBX bag |
| 5 | `RatingStars` | 5 phosphor stars, half-fill via clip mask. | Sephora |
| 6 | `SizeChip` | Square chip, sold-out = strike + 40% opacity disabled, selected = `chipFillStrong`. `recommended` variant adds dot top-right. | Burberry size grid |
| 7 | `Toast` | Bottom card, success/error/info, auto-dismiss 3500ms. | Generic |
| 8 | `EmptyState` | Centered icon + heading + body + optional CTA. | SSENSE wishlist |
| 9 | `ErrorState` | Same + retry CTA. | Generic |
| 10 | `Row` | Pressable: leading + label + optional value + chevron. 56pt min. | SSENSE settings |
| 11 | `CouponField` | Inline input + apply button. Applied = code chip + X. | Bag |
| 12 | `IconButton` | Pressable Icon, optional badge, 44×44 hit. | Burberry top-right |
| 13 | `WishlistHeart` | Heart pop + radial ping + medium haptic. | Burberry / Grailed |
| 14 | `SectionHeader` | Eyebrow caps title + optional `01 /` index + optional `See all ›`. | SSENSE / Burberry |
| 15 | `Stepper` | `01/06` pagination + thin progress bar. | Onboarding |
| 16 | `BodyTypeSelector` | Row of 3 `BodyTypeIcon` + label + selection ring. | HBX |
| 17 | `TierBadge` | Pill with tier name + tier icon. | HBX |
| 18 | `OfferBanner` | Peach pill body + X dismiss, parallax-in. | Farfetch |
| 19 | `LookCard` (v2) | 2–4 thumb stack + Look name + total. | Piqlo |
| 20 | `DropTile` | Hero photo + countdown + Notify-me toggle. | Piqlo |
| 21 | `FitHint` | Inline strip above PDP size grid. | Piqlo |

---

## 11. Atomic library — organisms

| # | Organism | Anatomy | Reference |
|---|---|---|---|
| 1 | `Header` | `text` (caps) / `icon` (chevron + icons) / `editorial` (transparent over photo) | SSENSE / Burberry / Editorial |
| 2 | `ProductCard` | Image + designer eyebrow + title + price stack + heart top-right | SSENSE PLP |
| 3 | `ProductHero` | Carousel + thumbnail rail OR carousel + dot pagination. Parallax. | SSENSE / Burberry |
| 4 | `VariantPicker` | Color row (Swatches) + size grid (SizeChips) + Size Guide link + Find In Store affordance | Burberry |
| 5 | `CartRow` | 80pt thumb + meta + price right + `MOVE TO WISHLIST | REMOVE` actions | SSENSE bag |
| 6 | `AddressCard` | Name + lines + actions + default badge | Generic |
| 7 | `OrderRow` | Date eyebrow + order # + total + status badge + chevron | SSENSE order history |
| 8 | `StatusTracker` | Horizontal stepper Confirmed→Packed→Shipped→Delivered, filled = `ink` | Generic |
| 9 | `ReviewCard` | Avatar + name + date + stars + body + verified badge | Sephora |
| 10 | `FilterSheet` | Department segmented + Sale toggle + Designer search/checklist + Size grid + Color swatches + Price range. Sticky bottom: `CLEAR ALL` + `APPLY (n)`. | SSENSE |
| 11 | `CarouselHero` | Photo + overlay (`01 / TRENDING THIS WEEK`) + optional CTA | Burberry indexed |
| 12 | `HorizontalRail` | SectionHeader + horizontal FlashList | SSENSE / Burberry |
| 13 | `OrderSummary` | Subtotal / Shipping / Tax / Discount / Atelier / Total. Hairline above Total. | SSENSE / HBX |
| 14 | `StickyCTA` | Bottom bar with optional left context + right CTA. Hairline top. Safe-area aware. | SSENSE |
| 15 | `ToastHost` | Portal queue manager. | CLAUDE.md |
| 16 | `ProductSkeleton` | ProductCard skeleton variant. | CLAUDE.md |
| 17 | `ErrorBoundary` | RN ErrorBoundary + ErrorState + Sentry. | CLAUDE.md |
| 18 | `BottomTabBar` | Custom: 4 tabs (HOME / SHOP / WISHLIST / BAG) caps text-only OR 5 with ACCOUNT. Active = small dot above caps label. Hairline top. | SSENSE |
| 19 | `FreeShipProgress` | Header inside Bag with green progress + dynamic copy. | HBX |
| 20 | `TierProgress` | Account user card with name + tier badge + progress + amount-to-next. | HBX |
| 21 | `SizeFinderSheet` | Sheet: BASIC | ADVANCED segmented + `BodyTypeSelector` + SAVE AND CONTINUE. | HBX |
| 22 | `LookBuilder` (v2) | Drag-drop canvas: 2–4 slots + Add Item tile + Look name + total + Save/Share/Add all. | Piqlo |
| 23 | `DropRail` (v2) | Horizontal rail of `DropTile`s. | Piqlo |
| 24 | `StyleDNAQuiz` | 6 cards, two-look A/B per card, swipe or tap. | Piqlo |

### Templates

| # | Template | Anatomy |
|---|---|---|
| 1 | `ScreenTemplate` | Screen + Header + scroll content + sticky CTA slot |
| 2 | `FormScreenTemplate` | + KeyboardAvoidingView + form ctx |
| 3 | `SheetTemplate` | `@gorhom/bottom-sheet` wrapper with brand styling |
| 4 | `ModalTemplate` | Full-screen modal for editorial overlays |
| 5 | `EditorialTemplate` | Full-bleed photo + scrim + content blocks (Drop landing, Lookbook) |

---

## 12. End-to-end screen anatomy (every screen)

For every screen below: layout, spacing in pt, type variant per text block, color tokens, motion notes, edge cases (empty / loading / error / offline).

### A · Auth + Onboarding

#### A1 Splash
- 100% canvas. Centered `piqlo-mark` 56×56pt at `surface`.
- Show duration 1200ms minimum.
- Crossfade 320ms `easing.standard` to A2 Welcome.
- Used for token validation handshake silently in background.
- Edge cases: token invalid → A2; token valid → straight to B1 Home.

#### A2 Welcome
- Full-bleed editorial photo bottom 60% (aspect 4:5, fills screen width).
- Photo is a single styled menswear figure, framed three-quarter, no face.
- Top 40% canvas with 24pt top inset, 20pt horizontal pad.
- Eyebrow `eyebrowM` `EST. 2026` (or similar legitimacy line) at top, 32pt below status bar.
- Display `displayXL` Welcome title, sentence case: `Considered menswear, delivered.` (one editorial sentence, two lines max).
- Body `bodyM` muted: `Discover designers we have curated for the way you actually dress.`
- 50/50 horizontal CTAs at 32pt above safe area:
  - `secondary` outline `EXPLORE` (tertiary feel via outline; user can browse without auth)
  - `primary` solid `SIGN IN`
- Both `labelL` ALL CAPS, height 56, gap 8pt between.
- Tertiary text link below: `Already a member? Sign in` — sentence case underline.
- Motion: photo crossfades from previous screen at 320ms; CTAs fade-up 24pt over 480ms `easing.emphasized`.

#### A3 Phone entry
- Header text `BACK` (caps left, naked text). No icon.
- Title `displayM`: `Enter your number.`
- Body `bodyM` muted: `We will text you a 6-digit code.`
- Field row: country flag chip (44×32pt rounded `xs`) + `+91` prefix + RN TextInput with bottom hairline. Label eyebrow caps `MOBILE NUMBER`.
- Sticky bottom: `primary` `CONTINUE` full-width, disabled until 10 digits entered.
- Edge cases: error shake (translateX -8 → 8 → 0 over 200ms) + `error` haptic.

#### A4 OTP verify
- Same header.
- Title `displayM`: `Enter the 6-digit code.`
- Body `bodyM` muted: `Sent to +91 98xxx xx231. Change number.`
- 6 separate input boxes 44×56, hairline bottom, `displayL` numeral inside, auto-advance focus.
- Resend timer text below input row: `Resend code in 0:28` muted.
- Sticky `CONTINUE` full-width.
- Auto-submit on 6th digit fill (no manual tap). 300ms loading then route.

#### A5 Onboarding hero
- Header: `01/06` stepper top-left (eyebrow `+1.0pt` caps) + 4pt thin `progressTrack` bar with `progressFill` width interpolated. `SKIP` text top-right (caps, naked).
- Title `displayXL`: `Tell us how you dress.`
- Body `bodyM`: `Six taps. We will get out of your way after.`
- Sticky `START` solid black.

#### A6 Style DNA quiz card 1, 2, 6
- Header: stepper `01/06` to `06/06` updating.
- Two stacked photos A (top) and B (bottom), each `4:5`, with 16pt gap.
- Eyebrow over A: `OPTION A`. Over B: `OPTION B`. (`eyebrowM`)
- Tap to choose, swipe-up gesture also valid.
- Selected option scales to 1.02 with `spring.drift` for 200ms then routes to next.
- Card 6 final replaces `OPTION A/B` with `LAST ONE`. After choice, auto-advance to A7 with crossfade 320ms.
- No CTAs.

#### A7 Body type setup
- Title `displayM`: `Find your size.`
- Body `bodyM` muted: `This shapes the size we recommend on every product.`
- BASIC | ADVANCED segmented (text-only with underline active).
- BASIC tab: `BodyTypeSelector` row of 3 (Flat / Average / Round), each 96×128 with line-illustration figure on `placeholderBg`. Selected = 1pt black ring outside, no fill.
- Sticky `SAVE AND CONTINUE` solid black.

#### A8 Size preference
- Title `displayM`: `Your usual sizes.`
- Body `bodyM` muted: `You can edit these any time.`
- Three rows:
  - `TOP` label + segmented chip group `S / M / L / XL / XXL`
  - `BOTTOM` label + segmented `28 / 30 / 32 / 34 / 36 / 38`
  - `SHOE` (UK) label + scrollable chip rail `6 / 7 / 8 / 9 / 10 / 11 / 12`
- Sticky `CONTINUE`.

#### A9 Notifications opt-in
- Photo top 50% `4:5`.
- Title `displayM` ALL CAPS variant: `BE THE FIRST TO KNOW.` (one allowed display caps moment)
- Body `bodyM` muted: `Drops, restocks, and a quiet note when something we think you will like arrives.`
- 50/50: `tertiary` `Not now` + `primary` `Notify me`.
- iOS-native permission sheet triggered after `Notify me`.

#### A10 Onboarding complete
- Centered green outline check 80pt with `success` color (1.5pt stroke).
- Title `displayL`: `You are in.`
- Body `bodyM` muted: `Welcome to Piqlo.`
- Single `primary` `ENTER PIQLO` CTA, full-width.
- Motion: check ring draws on (480ms) → check stroke draws on (240ms) → CTA fade-in.

### B · Home tab

#### B1 Home default
- Top nav: `PIQLO` wordmark center (eyebrow caps `+2.0pt`), no left icon, search icon `lg` right.
- Below nav: optional peach `OfferBanner` ONLY if active offer exists (B2 variant).
- Section 1: `01 / THIS WEEK` indexed editorial.
  - `CarouselHero` aspect 4:5, full-bleed.
  - Overlay text bottom-left at 24pt inset: eyebrow `eyebrowM` `EDITORIAL` + display `displayL` title (white over photo + 18% photo tint) + body `bodyS` white.
  - Single naked white `READ` link below body.
- Section 2: `02 / NEW ARRIVALS` rail.
  - `SectionHeader` with eyebrow caps + `See all ›` right.
  - Horizontal rail of 6 `ProductCard`s aspect 3:4, gap 12pt, inset 20pt.
- Section 3: `03 / DESIGNERS` brand circle rail.
  - 64×64 circles on `placeholderBg`, label `eyebrowS` caps under.
  - 12 brands visible scrollable.
- Section 4: `04 / DROP CALENDAR` (v2) — three `DropTile`s vertically stacked.
- Bottom: Tab bar text-only 4 tabs `HOME | SHOP | WISHLIST | BAG`. Active = 4pt dot above caps label.

#### B2 Home with peach offer banner
- Same as B1 with `OfferBanner` pinned at very top: `Free shipping on orders over ₹2,500. Until 30 Apr.` with X dismiss right.
- Banner is `accentSoft` bg, `accentSoftInk` text, body `bodyS` sentence case.
- Slides down on first paint over 320ms with parallax 0.6.

#### B3 Drop calendar
- Header text-style: `BACK` left, `DROPS` center caps, no right icon.
- Vertical list of `DropTile`s, full-width, each aspect 9:16 hero with overlay metadata bottom.
- Each tile: drop name eyebrow caps + display `displayM` title sentence case + countdown `dd : hh : mm : ss` `displayL` mono + Notify me toggle (iOS-native).

#### B4 Drop detail (editorial)
- Editorial template: full-bleed photo top 65% aspect 9:16, scrim 40% black gradient bottom.
- Overlay caption: eyebrow `LIVE NOW · DROP 04` + `displayXXL` editorial face title `Cotton Atelier` + countdown body.
- Below photo: editorial body `bodyL` 2 columns with 24pt gap.
- Items rail (`HorizontalRail` of `ProductCard`s).
- Sticky bottom: `NOTIFY ME` if pre-launch, `SHOP THE DROP` if live.

#### B5 Editorial collection landing
- Same template as B4 minus countdown.
- Title in editorial face if special collection; sans displayL otherwise.

#### B6 Brand detail (designer page)
- Header text `BACK` left + share icon right.
- Designer name center caps `eyebrowL`.
- 64×64pt brand circle at top, centered.
- About body `bodyL` (2–3 sentences max) muted.
- Filter chips horizontal rail: `SORT BY · NEW IN · CATEGORY · SIZE · PRICE`.
- 2-col grid of `ProductCard`s.

### C · Shop tab

#### C1 Shop root
- Top nav text: `MEN ▾` department dropdown left (caps eyebrow), search icon right.
- Title large left: `displayM` `Shop`.
- Below: `CATEGORIES | DESIGNERS` segmented underline.
- CATEGORIES tab: accordion list of category rows (`Row` molecules).
  - `CLOTHING ▸`
  - `OUTERWEAR ▸`
  - `SHIRTS ▸`
  - `TROUSERS ▸`
  - `KNITWEAR ▸`
  - `SHOES ▸`
  - `ACCESSORIES ▸`
  - `SALE` (red `error` color, no chevron — direct link)
  - `PRIVATE SALE` (red, direct)
  - `GIFT CARDS` (no chevron, direct)

#### C2 PLP default
- Top text nav: `BACK` left, `BAG (n)` right.
- Below nav: filter chip rail horizontal scroll: `ALL · NEW IN · SALE · UNDER ₹5,000`.
- 3-col grid of `ProductCard`s, gutter 4pt, image full-bleed in card.
- Card: image + designer eyebrow caps + title sentence case `bodyS` + price `priceS`.
- Sticky bottom: `SORT BY | FILTERS` solid black 50/50 split, both `labelL` caps tracking +0.5pt. No hairline between halves.

#### C3 PLP with applied filter pill
- Same as C2 with applied filters row at top: `Chip` molecules `applied` variant: `SIMONE ROCHA ✕` `SIZE M ✕` `UNDER ₹10,000 ✕` + `SAVE FILTER` naked link right.

#### C4 PLP empty (no results)
- `EmptyState`: small `magnifying-glass-x` icon, heading `displayM` `No matches.`, body `bodyM` muted `Try removing a filter, or shop everything.`, CTA `primary` `SHOP EVERYTHING`.

#### C5 PDP default
- Top nav text: `BACK` left, `BAG (n)` right.
- `ProductHero`: full-width image carousel aspect 3:4 + thumbnail rail of 5–6 squares 56×56 directly below, gap 4pt.
- Active thumbnail = 1pt black ring.
- Designer eyebrow `eyebrowL` ALL CAPS center-left at 16pt below thumbs: `SIMONE ROCHA`.
- Product title `headingL` sentence case directly below: `Pearl-trim cotton shirt`.
- Price `priceL` `₹38,500` left.
- Color row: `Colour:` body + value caps `IVORY` + 24pt circle swatches inline (3–5 swatches gap 8pt).
- Size row: body `Size:` left + `Size guide` link right (naked underline body).
- `FitHint` strip: thin `surfaceMuted` bg, body sentence case: `Based on your fit profile, M is recommended.` 12pt vertical pad.
- Size grid: chips of 6 sizes, rows of 6 if sneakers, 5 if apparel. Sold-out chips strikethrough at 40% opacity.
- `FIND IN STORE` row card with thumb + chevron + body line.
- Accordions:
  - `DESCRIPTION ▾`
  - `DETAILS & CARE ▾`
  - `SHIPPING & RETURNS ▾`
  - `COMPLIMENTARY GIFT WRAP ▾`
- Sticky bottom: `ADD TO BAG` solid black + heart wishlist icon to its right (88pt total height).

#### C6 PDP sale variant
- Same as C5 with `PriceTag` sale variant under title:
  - `priceSale` `₹2,899` (red)
  - `priceStrike` `₹4,500` (gray strike, gap 8pt right)
  - `eyebrowS` `−35%` red (gap 8pt right)
- Inline above accordions: small body `bodyS` muted: `Sale prices are final. No further returns.`

#### C7 Size guide sheet
- Bottom sheet, snap point 80% screen height.
- Drag handle 36×4 pill `inkFaint`.
- Title `headingL` `Size guide.`
- BASIC | ADVANCED segmented (BASIC = standard size table, ADVANCED = body-measurement matcher).
- Table with hairline rows: Size · Chest · Waist · Hip · Length.
- Bottom: `tertiary` `View body measurement guide ›`.

#### C8 Gallery full-screen image viewer
- Black canvas (`canvas` switches to `ink`).
- Image fits screen with `contain`.
- Pinch zoom + swipe to dismiss.
- 8 dot indicator below.
- Top-right `X close` text caps (white).
- Bottom thin progress: `2 / 6` mono caps.

#### C9 Reviews list
- Header text `BACK` left + count right `(48 reviews)`.
- Sticky tabs: `ALL · POSITIVE · NEUTRAL · NEGATIVE` segmented underline. Active bold.
- List of `ReviewCard`s.

### D · Search tab

#### D1 Search empty
- Top nav: `SearchBar` full-width with `BAG (n)` right.
- Below: `RECENT SEARCHES` eyebrow header + horizontal chip rail of last 5 searches with X dismiss.
- `TRENDING` eyebrow + chip rail (12 chips: `OFF-WHITE · RICK OWENS · ALD · CDG · LEMAIRE · STÜSSY · SUPREME · BAPE · KAPITAL · OUR LEGACY · ENGINEERED GARMENTS · NEEDLES`).
- `POPULAR DESIGNERS` eyebrow + brand circle rail.

#### D2 Search results
- Same as PLP (C2) with active query at top in chip pill form.

#### D3 Search no results
- `EmptyState`: heading `displayM` `Nothing matches "`+query+`".`, body `bodyM` muted `Try a different word, or browse everything.`, CTA `tertiary` `View all` + `primary` `SHOP EVERYTHING`.

### E · Wishlist tab

#### E1 Wishlist grid
- Top nav text: `WISHLIST (n)` center caps.
- Filter chip rail: `ALL · ON SALE · IN MY SIZE · BACK IN STOCK`.
- 2-col grid of `ProductCard`s with heart filled top-right.
- Long-press card → action sheet with `Move to bag · Remove · Share · Find similar`.

#### E2 Wishlist empty
- `EmptyState`: small `heart` icon, heading `Saved is empty.`, body `Tap the heart on anything to keep it here.`, CTA `primary` `SHOP NOW`.

#### E3 Wishlist filters sheet
- Bottom sheet 60% height.
- Title `Filter saved.`.
- Sections: Department · Designer · Size · Sale only · Sort.
- Sticky `CLEAR ALL · APPLY (n)`.

### F · Bag + Checkout

#### F1 Bag with 3 items
- Top nav text: `BACK` left, `BAG (3)` center caps, no right action.
- `FreeShipProgress` at top:
  - Body sentence case: `Spend ₹2,401 more for free shipping.` muted.
  - 4pt height progress bar with `progressFill` 25% width, animated when items change.
- Cart rows (3 of `CartRow`):
  - Thumb 80×80 left.
  - Designer caps eyebrow + title sentence + color/size body muted.
  - Price right `priceM`.
  - Naked text actions row: `MOVE TO WISHLIST` `REMOVE`.
- Promo `CouponField`: input + `APPLY` button.
- Order summary block:
  - `Subtotal` `₹37,500`
  - `Shipping` `Free`
  - `Tax (incl.)` `—`
  - `Atelier Silver discount (5%)` `−₹1,875` (label muted, value `success` green)
  - hairline divider
  - `TOTAL` caps `priceL` `₹35,625`
- Sticky bottom: lock icon + `SECURE CHECKOUT` solid black (88pt total).

#### F2 Empty bag
- `EmptyState`: `shopping-bag` icon, heading `Your bag is empty.`, body `Browse menswear we have curated for the way you actually dress.`, CTA `primary` `SHOP NOW`.

#### F3 Checkout single page
- Single scroll. Sections separated by 32pt gap.
- 1) `SHIPPING TO` eyebrow + selected `AddressCard`. `Change ›` link right.
- 2) `DELIVERY` eyebrow + 2 radio options:
  - `Standard — 4–6 days · Free`
  - `Express — 2 days · ₹250`
- 3) `PAYMENT` eyebrow + selected payment row + `Change ›`.
- 4) `REVIEW` eyebrow + collapsed list of items + total.
- Sticky bottom: total left muted body + `PLACE ORDER` solid black right.

#### F4 Address picker sheet
- Bottom sheet 70%.
- Title `Choose address.`.
- List of `AddressCard`s with radio-style select.
- `+ ADD NEW ADDRESS` row at bottom (caps tertiary).

#### F5 Address edit form
- Full-screen form with `BACK` `SAVE` text nav.
- Fields with eyebrow caps labels + bottom hairline:
  - `FULL NAME`
  - `MOBILE NUMBER`
  - `PINCODE` (auto-fills city/state from API)
  - `HOUSE / FLAT`
  - `STREET / AREA`
  - `CITY` + `STATE` (read-only after pincode)
  - `LANDMARK` (optional)
  - `ADDRESS TYPE` segmented `HOME · WORK · OTHER`
  - `Default address` toggle row.
- Sticky `SAVE` solid black.

#### F6 Payment method sheet
- Bottom sheet 80%.
- Title `Pay with.`.
- Sections:
  - `UPI` segmented icons: GPay / PhonePe / Paytm / BHIM / Other UPI ID input.
  - `CARDS` saved list with last 4 + `+ ADD NEW CARD` row.
  - `WALLETS` (Mobikwik / Amazon Pay / etc.).
  - `COD` row (toggle visible only for orders under ₹10,000).
- Each method opens Razorpay handoff.

#### F7 Razorpay handoff loading
- Centered `piqlo-mark` 56×56 pulsing scale 0.95↔1.0 with `spring.drift`.
- Body `bodyM` muted: `Securing your payment with Razorpay.`
- Auto-routes when SDK callback returns.

#### F8 Order complete
- Centered `success` outline check 80pt (1.5pt stroke). Ring then check, both drawn-on.
- Title `displayL` ALL CAPS: `ORDER PLACED.`
- Body `bodyM` muted: `Order #PQ-24178 · 26 Apr 2026 · 11:37 IST.`
- Body `bodyM` muted: `We will email a receipt and notify you when it ships.`
- Single `primary` `VIEW ORDER DETAILS` solid black.
- Tertiary text below: `Continue shopping` underline.
- No confetti. No bouncing. No auto-redirect.

### G · Account tab

#### G1 Account home
- Top text nav: `ACCOUNT` center caps + settings cog right.
- User card 100% width:
  - Avatar 40×40 left.
  - Name (Title Case) + `TierBadge` `SILVER` pill inline right of name.
  - `Level Progress` body muted + `progressTrack` bar with `progressFill` width interpolated + amount-to-next caps.
- Section list (Rows):
  - `ORDERS ›`
  - `WISHLIST ›`
  - `LOOKS ›` (v2)
  - hairline gap
  - `ADDRESSES ›`
  - `PAYMENT METHODS ›`
  - hairline gap
  - `ATELIER TIER ›`
  - `SIZE PROFILE ›`
  - `STYLE DNA ›`
  - hairline gap
  - `NOTIFICATIONS ›`
  - `LANGUAGE & CURRENCY ›`
  - `THEME ›`
  - `SUPPORT ›`
  - `ABOUT ›`
  - hairline gap
  - `LOG OUT` red `error` color, no chevron.
- Bottom small text: `Piqlo · v0.1.0`.

#### G2 Orders list
- Top text nav `BACK` `ORDERS`.
- Filter chip rail: `ALL · IN TRANSIT · DELIVERED · RETURNED`.
- List of `OrderRow`s.

#### G3 Order detail
- Top text nav `BACK` `ORDER #PQ-24178`.
- `StatusTracker` horizontal at top: 4 stages (Confirmed → Packed → Shipped → Delivered). Filled = `ink`. Active stage label below.
- Tracking eyebrow + tracking number mono.
- Items list (`CartRow` variant — no actions, no qty stepper).
- `OrderSummary`.
- Bottom actions: `RAISE CONCERN` tertiary + `CANCEL ORDER` destructive (only if status allows).

#### G4 Addresses list
- List of `AddressCard`s with default badge on one.
- `+ ADD NEW ADDRESS` row at bottom.

#### G5 Payment methods list
- List of cards/UPI handles with last 4 / handle + remove X.
- `+ ADD NEW METHOD` row.

#### G6 Atelier tier
- Top text nav `BACK` `ATELIER TIER`.
- Hero photo aspect 4:5 with overlay `displayXXL` editorial `Atelier`.
- Tier cards 3 stacked:
  - `SILVER · ₹0–₹50,000 / yr` — benefits list.
  - `GOLD · ₹50,000–₹2,00,000 / yr` — benefits list.
  - `ATELIER · ₹2,00,000+ / yr` — benefits list.
- Current tier card has 1pt `ink` ring around it.
- Body `bodyM` underneath: `Spend resets every 12 months.`

#### G7 Size profile edit
- Same as A7+A8 combined, prefilled.
- Sticky `SAVE` solid black.

#### G8 Style DNA edit
- Top nav text `BACK` `STYLE DNA`.
- Radar chart (5 axes: Tailored / Streetwear / Heritage / Avant-garde / Athleisure) with `ink` polygon fill 20% opacity.
- Body `bodyM`: `You lean tailored with a streetwear edge. We will surface those first.`
- CTA `secondary` `RETAKE THE QUIZ`.

#### G9 Settings
- List of `Row`s:
  - `NOTIFICATIONS` (toggle row sub-screen).
  - `LANGUAGE` (English / Hindi / Tamil / Telugu).
  - `CURRENCY` (INR locked at v1).
  - `THEME` (System / Light / Dark).
  - `LEGAL` (Terms / Privacy / Returns).
  - `ABOUT` (version / build).

#### G10 Support
- `FAQ ›` row top.
- `Chat with us ›` row.
- `Email us` row with mailto.
- `Call` row with tel link.

### H · Look-builder (v2)

H1 Looks home, H2 Look editor, H3 Look detail — full spec deferred until after v1 ship.

---

## 13. Edge case catalog

For every screen above, define four states. Pattern repeats:

- **Loading** — Skeleton variant of the screen. Never spinner alone.
- **Empty** — `EmptyState` molecule with screen-appropriate copy + single CTA.
- **Error** — `ErrorState` molecule with retry CTA.
- **Offline** — Top of-screen banner `accentSoft` bg: `You are offline. Some content may be stale.` Persistent until network restored. Behind the scenes, served from MMKV cache.

---

## 14. Microcopy library (extract; full list lives in `i18n/en.json`)

| Key | EN |
|---|---|
| `auth.welcome.title` | Considered menswear, delivered. |
| `auth.welcome.body` | Discover designers we have curated for the way you actually dress. |
| `bag.empty.title` | Your bag is empty. |
| `bag.empty.body` | Browse menswear we have curated for the way you actually dress. |
| `bag.freeship.belowThreshold` | Spend ₹{amount} more for free shipping. |
| `bag.freeship.met` | You unlocked free shipping. |
| `wishlist.empty.title` | Saved is empty. |
| `wishlist.empty.body` | Tap the heart on anything to keep it here. |
| `pdp.fitHint` | Based on your fit profile, {size} is recommended. |
| `pdp.sale.note` | Sale prices are final. No further returns. |
| `order.complete.title` | Order placed. |
| `order.complete.body` | We will email a receipt and notify you when it ships. |
| `notifications.optIn.title` | Be the first to know. |
| `notifications.optIn.body` | Drops, restocks, and a quiet note when something we think you will like arrives. |
| `error.generic` | Something went wrong. |
| `error.offline` | You are offline. Some content may be stale. |

---

## 15. Image system

Every product render goes through one pipeline:

1. Source: 2400×3200 master (3:4) at `>= 80% jpeg` or `webp`.
2. CDN serves three sizes: `thumb 480×640`, `card 720×960`, `hero 1080×1440`.
3. Picked by `Image` atom based on layout context.
4. Skeleton on first paint, FastImage 240ms fade-in once loaded.
5. Wireframe placeholder uses `placeholderBg` warm-gray + `placeholderFigure` block.

---

## 16. Accessibility

- Every interactive element: `accessibilityLabel`, `accessibilityRole`, `accessibilityHint` if action is non-obvious.
- Min tap area `44×44pt`. Use `hitSlop` to expand without resizing visual.
- Focus ring `2pt` offset `2pt`.
- Body text contrast ≥ 4.5:1.
- Dynamic Type: scale type up to 130% gracefully without overflow.
- VoiceOver order matches visual reading order.
- Reduced Motion (iOS setting): disable parallax, reduce spring stiffness, replace animated reveals with crossfades.

---

## 17. Open decisions (lock these before code)

| # | Question | Recommendation | Why |
|---|---|---|---|
| 1 | Editorial face license | `New York` (free) at v1. Upgrade to `PP Editorial New` at v2 if budget. | Ship without dependency. |
| 2 | Drop calendar at v1? | No. v2. | Needs editorial production calendar. |
| 3 | Look-builder at v1? | No. v2. | Big UX, ML-assisted suggestion later. |
| 4 | Style DNA quiz at v1? | Yes. | Trivial to wire, big differentiation. |
| 5 | Atelier Tier at v1? | Yes (visual only, all users Silver). | Backend wiring waits. |
| 6 | PLP grid default | 3-col with 2-col toggle. | SSENSE law. |
| 7 | Bottom tabs | 4 (HOME / SHOP / WISHLIST / BAG); Account moves to top-right cog in nav OR a fifth tab. **Recommendation: 5 tabs (HOME / SHOP / WISHLIST / BAG / ACCOUNT) for thumb reach** — diverges slightly from SSENSE's 4 but aligns with HBX/Burberry and Indian thumb-reach habits. | Practical override. |
| 8 | Sale red | Keep `#D62828` (Grailed). | Distinct from luxury oxblood; signals sale honestly. |

---

## 18. What we are NOT building

To stay premium, we say no to:
- Coupon-shouting on home (no `EXTRA 20% OFF` banners).
- Countdown timers anywhere except Drop tiles.
- Confetti, sparkle, and animated stickers anywhere.
- Auto-playing video on home.
- Bundles (`Buy this and get that 50% off`).
- Loyalty points expiry warnings.
- Rating prompts after every order.
- Inline display of "X people bought this in the last hour."
- Product carousels with autoplay.
- Stickers, badges, or promo art that overlays product photography.

These are the moves Indian e-commerce reaches for to drive conversion. Each one breaks the spell.

---

## 19. Read order for the next session

1. This doc (`PIQLO_DESIGN_SYSTEM.md`).
2. `05_mobbin_deep_audit.md` — for reference patterns per anchor app.

Older docs (00–04, 06) are historical research; do not read for implementation.

After this is approved, the implementation order from `00_README.md` §"What's next" stands.
