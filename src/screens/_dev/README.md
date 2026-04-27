# src/screens/_dev

Developer-only screens. Not shipped to users. Useful for:

- Verifying primitives render correctly against the theme
- Smoke-testing dark mode parity
- Exercising motion presets
- Demoing new atoms before they enter the app navigation

The leading underscore signals "private/dev". This folder is intentionally excluded from production routes — `Showcase` is wired into `App.tsx` only while bootstrapping. Once real screens land, swap `Showcase` out for the real RootNavigator.
