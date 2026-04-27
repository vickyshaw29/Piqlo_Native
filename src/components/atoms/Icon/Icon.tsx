import React, { memo } from 'react';
import * as PhosphorIcons from 'phosphor-react-native';

import { useTheme } from '@/theme';
import type { ColorKey, IconSizeKey, IconWeightKey } from '@/theme';

export type IconName = keyof typeof PhosphorIcons;

export interface IconProps {
  name: IconName;
  size?: IconSizeKey | number;
  weight?: IconWeightKey;
  color?: ColorKey | string;
  mirrored?: boolean;
}

const isColorKey = (value: string): value is ColorKey =>
  !value.startsWith('#') && !value.startsWith('rgb');

const IconBase = ({
  name,
  size = 'md',
  weight = 'regular',
  color = 'ink',
  mirrored,
}: IconProps) => {
  const theme = useTheme();
  const Component = PhosphorIcons[name] as React.ComponentType<{
    size: number;
    weight: IconWeightKey;
    color: string;
    mirrored?: boolean;
  }>;

  if (!Component) {
    return null;
  }

  const resolvedSize = typeof size === 'number' ? size : theme.iconSize[size];
  const resolvedColor = isColorKey(color) ? theme.colors[color as ColorKey] : color;

  return (
    <Component
      size={resolvedSize}
      weight={weight}
      color={resolvedColor}
      mirrored={mirrored}
    />
  );
};

export const Icon = memo(IconBase);
