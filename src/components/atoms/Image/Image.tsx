import React from 'react';
import { View, type ViewStyle } from 'react-native';
import FastImage, { type FastImageProps, type Source } from '@d11/react-native-fast-image';

import { useTheme } from '@/theme';
import type { AspectRatio, ColorKey } from '@/theme';

import { buildImageContainer, imageSheet } from './Image.styles';

export interface ImageProps extends Omit<FastImageProps, 'source' | 'style'> {
  source: Source | number;
  aspectRatio?: keyof AspectRatio | number;
  placeholderColor?: ColorKey;
  width?: number | string;
  height?: number | string;
  style?: ViewStyle;
}

export const Image = ({
  source,
  aspectRatio = 'product',
  placeholderColor = 'surfaceSunken',
  width = '100%',
  height,
  style,
  resizeMode = FastImage.resizeMode.cover,
  ...rest
}: ImageProps) => {
  const theme = useTheme();
  const containerStyle = buildImageContainer(
    theme,
    width,
    height,
    aspectRatio,
    placeholderColor,
  );

  return (
    <View style={[containerStyle, style]}>
      <FastImage
        {...rest}
        source={source}
        resizeMode={resizeMode}
        style={imageSheet.fillFade}
      />
    </View>
  );
};
