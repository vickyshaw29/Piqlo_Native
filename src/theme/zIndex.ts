export const zIndex = {
  base: 0,
  raised: 1,
  sticky: 10,
  header: 20,
  tabBar: 30,
  toast: 50,
  sheet: 100,
  modal: 200,
  overlay: 300,
} as const;

export type ZIndex = typeof zIndex;
export type ZIndexKey = keyof ZIndex;
