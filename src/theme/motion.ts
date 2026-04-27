import { Easing } from 'react-native-reanimated';

export const duration = {
  instant: 80,
  fast: 160,
  base: 240,
  slow: 320,
  slower: 480,
  slowest: 720,
} as const;

export type DurationKey = keyof typeof duration;

export const easing = {
  standard: Easing.bezier(0.4, 0, 0.2, 1),
  emphasized: Easing.bezier(0.2, 0, 0, 1),
  decelerate: Easing.bezier(0, 0, 0.2, 1),
  accelerate: Easing.bezier(0.4, 0, 1, 1),
  inOutBack: Easing.bezier(0.68, -0.55, 0.27, 1.55),
} as const;

export const spring = {
  press: { damping: 18, stiffness: 320, mass: 0.6 },
  sheet: { damping: 22, stiffness: 280, mass: 0.8 },
  pop: { damping: 12, stiffness: 380, mass: 0.5 },
  drift: { damping: 30, stiffness: 180, mass: 1.0 },
} as const;

export const scale = {
  press: 0.97,
  pressTight: 0.98,
  pressLoud: 0.95,
  pop: 1.12,
} as const;

export const opacity = {
  press: 0.6,
  disabled: 0.4,
  scrim: 0.72,
  glass: 0.92,
} as const;

export const blurRadius = {
  none: 0,
  sm: 8,
  md: 16,
  lg: 24,
} as const;

export const tracking = {
  tightest: -1.5,
  tighter: -1.0,
  tight: -0.5,
  base: 0,
  loose: 0.5,
  looser: 1.0,
  loosest: 1.5,
} as const;

export const trackingPt = tracking;

export const stagger = {
  fast: 40,
  base: 60,
  slow: 80,
} as const;

export const skeleton = {
  shimmerDuration: 1200,
  shimmerOpacityFrom: 0.4,
  shimmerOpacityTo: 1,
} as const;

export const sharedTransition = {
  imageHero: 'piqlo.product.hero',
} as const;
