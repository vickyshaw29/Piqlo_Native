import React from 'react';
import Svg, { Path } from 'react-native-svg';

export type BodyShape = 'flat' | 'average' | 'round' | 'narrow' | 'broad';

export interface BodyTypeFigureProps {
  shape: BodyShape;
  size?: number;
  color: string;
}

const PATHS: Record<BodyShape, string> = {
  flat: 'M30 10 H50 V18 L62 28 V70 L56 80 H24 L18 70 V28 L30 18 Z',
  average: 'M28 10 H52 V18 L64 30 V70 L58 82 H22 L16 70 V30 L28 18 Z',
  round: 'M26 10 H54 V18 L68 32 V70 L60 84 H20 L12 70 V32 L26 18 Z',
  narrow: 'M30 10 H50 V18 L60 28 V72 L54 80 H26 L20 72 V28 L30 18 Z',
  broad: 'M22 10 H58 V18 L72 32 V70 L62 84 H18 L8 70 V32 L22 18 Z',
};

export const BodyTypeFigure = ({
  shape,
  size = 96,
  color,
}: BodyTypeFigureProps) => (
  <Svg width={size} height={size} viewBox="0 0 80 92">
    <Path d={PATHS[shape]} fill={color} />
  </Svg>
);
