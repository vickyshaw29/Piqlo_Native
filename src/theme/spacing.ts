export const spacing = {
  '0': 0,
  '0.5': 2,
  '1': 4,
  '1.5': 6,
  '2': 8,
  '3': 12,
  '4': 16,
  '5': 20,
  '6': 24,
  '7': 28,
  '8': 32,
  '10': 40,
  '12': 48,
  '14': 56,
  '16': 64,
  '20': 80,
  '24': 96,
} as const;

export type Spacing = typeof spacing;
export type SpacingKey = keyof Spacing;

export const radius = {
  none: 0,
  xs: 2,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  pill: 999,
} as const;

export type Radius = typeof radius;
export type RadiusKey = keyof Radius;

export const layout = {
  screenPaddingH: 20,
  screenPaddingTop: 12,
  screenPaddingBottom: 16,
  screenPaddingTight: 16,
  sectionGap: 32,
  contentMaxWidth: 640,
  bottomCTAHeight: 88,
  topNavHeight: 48,
  tabBarHeight: 56,
  sheetTopOffset: 76,
  filterRailHeight: 50,
  gridGap: 2,
  gridRowGap: 16,
} as const;

export type Layout = typeof layout;

export const aspectRatio = {
  product: 3 / 4,
  editorialHero: 4 / 5,
  square: 1,
  landscape: 16 / 9,
  portrait: 4 / 5,
} as const;

export type AspectRatio = typeof aspectRatio;

export const hitSlop = { top: 8, bottom: 8, left: 8, right: 8 } as const;
export const hitSlopRow = { top: 12, bottom: 12, left: 0, right: 0 } as const;
export const hitSlopLarge = { top: 16, bottom: 16, left: 16, right: 16 } as const;

export const minTapSize = 44;
