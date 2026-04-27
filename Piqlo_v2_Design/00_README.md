# Piqlo v2 — Design System Source of Truth

This folder is the design intelligence for Piqlo v2. Every decision is anchored to a Mobbin Premium reference. Production-ready, code-ready, zero loopholes.

## Read order

1. `PIQLO_DESIGN_SYSTEM.md` — master spec. Brand DNA, every token, every component, every screen end-to-end. This is the file engineers and designers work from.
2. `05_mobbin_deep_audit.md` — forensic audit of the five reference apps (SSENSE, Burberry, Farfetch, Grailed, HBX). Every screen, element, flow, with cross-app comparison.
3. `FIGMA_HANDOFF.md` — three paths to land the wireframes inside Figma (html.to.design plugin, Frames SVG drag-drop, Print-to-PDF fallback) plus color and type style setup.
4. `Piqlo_iOS_Wireframes_Standalone.html` — interactive wireframes. All 54 frames, hi-fi typography, real layout, abstract figure placeholders. Opens in any browser.

Optional companion files (download from the Claude Design project when you need them):

- `Piqlo_iOS_Wireframes_Real.html` — same wireframes with real menswear photography (Loremflickr-seeded, stable per slot).
- `Piqlo_Wireframes_Print.html` — single-column print layout. Cmd+P → PDF for offline reading or Figma import.
- `Piqlo_Frames.svg` — all 54 frames as native vectors with `<g id>` and `<title>` per frame. Drag straight into Figma for editable groups.

## Anchor references (Mobbin Premium, confirmed)

| Anchor | Role | Why |
|---|---|---|
| **SSENSE** | Aesthetic ceiling | Editorial gold standard for luxury fashion mobile UX. Monochrome, ALL CAPS nav, sharp corners, photo-first. |
| **Burberry** | Warmth floor | Heritage editorial overlays, real-time form validation, accordion PDP, native iOS feel. |
| **Farfetch** | Modern luxury | Lighter weight typography, sentence case CTAs, peach offer banner, app-like polish. |
| **Grailed** | Menswear / streetwear | Sale price stack, AUTHENTICATED badges, offer flow, brand profile pattern. |
| **HBX** | Loyalty + size finder | HBX Pro tiers, free-ship progress bar, body-type size finder. |

## Aesthetic positioning

Anchored to SSENSE's editorial restraint. Monochrome. Sharp corners (radius 0). Photo as the brand. ALL CAPS for navigation, eyebrows, button labels, prices. Sentence case for product titles. No accent colors except a single peach offer banner (Farfetch). Color is reserved for state (sale red, validation green, error red, free-ship green). Dark mode is a first-class citizen.

## Stack alignment (per CLAUDE.md, locked)

React Native 0.85.2 + New Arch + Hermes. TypeScript strict. React Navigation 7. TanStack Query v5 + Zustand + MMKV. Reanimated v4 + Worklets + Gesture Handler. FlashList v2. @d11/react-native-fast-image. @gorhom/bottom-sheet. phosphor-react-native. react-hook-form + zod. react-native-razorpay. @react-native-firebase/auth. Sentry. Keychain.

Bundle id `in.piqlo` (Kotlin source uses backticks because `in` is reserved). Native folders generated exclusively by `@react-native-community/cli`; never hand-written.

## Hard rules carried into the rebuild

- No hex outside `src/theme/palette.ts`.
- No inline styles, always `StyleSheet.create`.
- No file over 300 lines.
- No emoji anywhere (code, comments, commits, UI, docs).
- No `any` type.
- No default exports for components (only `App.tsx` and config files exempted).
- No magic numbers.
- No FlatList, no RN Image, no AsyncStorage, no vector-icons.
- No console.log, no TODO, no FIXME in committed code.
- No double hyphens in any text.
- Every Pressable: AnimatedPressable + `withSpring(0.97, spring.press)` + haptic.
- Every screen: wrapped in Screen primitive.
- Every list: FlashList with `estimatedItemSize`.
- Every image: FastImage via the Image atom.
- Every mutation: optimistic update with rollback.
- Every form: react-hook-form + zod.
- Every async boundary: ErrorBoundary + Skeleton.
- Every interactive element: `accessibilityLabel` + `accessibilityRole`.
- No spinners, skeletons only.

## What's next

Run order, after `PIQLO_DESIGN_SYSTEM.md § 17` open decisions are confirmed:

1. Build `src/theme/*` to match `PIQLO_DESIGN_SYSTEM.md` § 3–7.
2. Build atoms from § 9.
3. Build molecules from § 10.
4. Build organisms from § 11.
5. Build templates from § 12.
6. Build navigation shell against § 13 screen archetypes.
7. Build screens flow-by-flow.
8. Wire stores + queries (auth, cart, wishlist, products, orders) against `https://api.piqlo.in`.
9. `npm run validate` (typecheck + lint + test) before declaring done.

## Folder layout

```
Piqlo_v2_Design/
├─ 00_README.md                          ← this file
├─ PIQLO_DESIGN_SYSTEM.md                ← master spec
├─ 05_mobbin_deep_audit.md               ← reference audit
├─ FIGMA_HANDOFF.md                      ← Figma import paths
├─ Piqlo_iOS_Wireframes_Standalone.html  ← interactive wireframes (abstract placeholders)
└─ archive/                              ← superseded early-pass notes, safe to delete
```
