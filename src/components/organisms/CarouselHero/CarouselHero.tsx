import React from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { Image, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import {
  buildContainer,
  buildCtaPill,
  carouselSheet,
} from './CarouselHero.styles';

export interface CarouselHeroProps {
  index?: string;
  title: string;
  subtitle?: string;
  imageUri: string;
  ctaLabel?: string;
  onCta?: () => void;
  aspectRatio?: 'editorialHero' | 'square';
  inverted?: boolean;
}

export const CarouselHero = ({
  index,
  title,
  subtitle,
  imageUri,
  ctaLabel,
  onCta,
  aspectRatio = 'editorialHero',
  inverted = true,
}: CarouselHeroProps) => {
  const theme = useTheme();
  const labelColor = inverted ? 'inkInverse' : 'ink';

  return (
    <View style={buildContainer()}>
      <View style={carouselSheet.imageWrap}>
        <Image source={{ uri: imageUri }} aspectRatio={aspectRatio} />
        {inverted ? (
          <LinearGradient
            colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.55)']}
            style={carouselSheet.gradient}
            pointerEvents="none"
          />
        ) : null}
        <View style={carouselSheet.contentLayer}>
          {index ? (
            <Text variant="eyebrowS" color={labelColor}>
              {index}
            </Text>
          ) : null}
          <Text variant="displayM" color={labelColor}>
            {title}
          </Text>
          {subtitle ? (
            <Text
              variant="bodyM"
              color={labelColor}
              style={carouselSheet.bodyTop}
            >
              {subtitle}
            </Text>
          ) : null}
          {ctaLabel && onCta ? (
            <Pressable
              onPress={onCta}
              style={buildCtaPill(theme)}
              accessibilityRole="button"
              accessibilityLabel={ctaLabel}
              haptic="impactLight"
            >
              <Text variant="labelM" color="ink">
                {ctaLabel}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
};
