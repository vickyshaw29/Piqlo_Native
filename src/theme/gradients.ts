import { palette } from './palette';

export interface GradientSet {
  photoOverlayBottom: readonly string[];
  photoOverlayTop: readonly string[];
  shimmer: readonly string[];
  inkFade: readonly string[];
}

export const lightGradients: GradientSet = {
  photoOverlayBottom: [
    'rgba(0,0,0,0)',
    'rgba(0,0,0,0.4)',
    'rgba(0,0,0,0.7)',
  ],
  photoOverlayTop: [
    'rgba(0,0,0,0.5)',
    'rgba(0,0,0,0.2)',
    'rgba(0,0,0,0)',
  ],
  shimmer: [palette.gray100, palette.gray150, palette.gray100],
  inkFade: [palette.black, 'rgba(10,10,10,0)'],
};

export const darkGradients: GradientSet = {
  photoOverlayBottom: [
    'rgba(0,0,0,0)',
    'rgba(0,0,0,0.5)',
    'rgba(0,0,0,0.85)',
  ],
  photoOverlayTop: [
    'rgba(0,0,0,0.6)',
    'rgba(0,0,0,0.3)',
    'rgba(0,0,0,0)',
  ],
  shimmer: [palette.gray900, palette.gray800, palette.gray900],
  inkFade: [palette.gray50, 'rgba(250,250,250,0)'],
};

export type GradientKey = keyof GradientSet;
