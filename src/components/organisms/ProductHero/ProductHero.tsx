import React, { useState } from 'react';
import { Dimensions, ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';

import { Image, Pressable } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { ProductImage } from '@/types/domain';

import { buildDot, buildSlide, buildThumb, heroSheet } from './ProductHero.styles';

export interface ProductHeroProps {
  images: ProductImage[];
  width?: number;
  showThumbs?: boolean;
  onIndexChange?: (index: number) => void;
}

const screenWidth = Dimensions.get('window').width;

export const ProductHero = ({ images, width, showThumbs = true, onIndexChange }: ProductHeroProps) => {
  const theme = useTheme();
  const slideWidth = width ?? screenWidth;
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newIndex = Math.round(e.nativeEvent.contentOffset.x / slideWidth);
    if (newIndex !== activeIndex) {
      setActiveIndex(newIndex);
      onIndexChange?.(newIndex);
    }
  };

  return (
    <View>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {images.map((img) => (
          <View key={img.id} style={buildSlide(slideWidth)}>
            <Image
              source={{ uri: img.uri }}
              aspectRatio={3 / 4}
              width={slideWidth}
              placeholderColor="surfaceSunken"
            />
          </View>
        ))}
      </ScrollView>
      <View style={heroSheet.paginationDots}>
        {images.map((img, idx) => (
          <View key={img.id} style={buildDot(theme, idx === activeIndex)} />
        ))}
      </View>
      {showThumbs && images.length > 1 ? (
        <View style={heroSheet.thumbsRow}>
          {images.slice(0, 6).map((img, idx) => (
            <Pressable
              key={img.id}
              onPress={() => {
                setActiveIndex(idx);
                onIndexChange?.(idx);
              }}
              style={buildThumb(theme, idx === activeIndex, 48)}
              accessibilityRole="button"
              accessibilityLabel={`Image ${idx + 1}`}
              haptic="selection"
            >
              <Image
                source={{ uri: img.uri }}
                aspectRatio={1}
                width={48}
                placeholderColor="surfaceSunken"
              />
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
};
