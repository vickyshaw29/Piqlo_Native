import React from 'react';
import { View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { brandCircleSheet } from './BrandCircle.styles';

const initialsOf = (name: string): string => {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export interface BrandCircleProps {
  name: string;
  imageUri?: string;
  onPress?: () => void;
}

export const BrandCircle = ({ name, imageUri, onPress }: BrandCircleProps) => {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={brandCircleSheet.wrap}
      accessibilityRole="button"
      accessibilityLabel={name}
      haptic="selection"
      pressedScale={theme.motion.scale.pressTight}
    >
      <View
        style={[
          brandCircleSheet.circle,
          { backgroundColor: theme.colors.placeholderBg },
        ]}
      >
        {imageUri ? (
          <FastImage
            source={{ uri: imageUri }}
            style={brandCircleSheet.circle}
            resizeMode={FastImage.resizeMode.cover}
          />
        ) : (
          <Text variant="eyebrowL" color="ink" style={brandCircleSheet.initials}>
            {initialsOf(name)}
          </Text>
        )}
      </View>
      <Text variant="eyebrowS" color="inkMuted" numberOfLines={1} style={brandCircleSheet.label}>
        {name.toUpperCase()}
      </Text>
    </Pressable>
  );
};
