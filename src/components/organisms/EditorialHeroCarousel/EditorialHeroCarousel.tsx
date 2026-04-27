import React, { useRef, useState } from 'react';
import {
  Dimensions,
  ScrollView,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import FastImage from '@d11/react-native-fast-image';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { heroCarouselSheet } from './EditorialHeroCarousel.styles';

export interface EditorialHeroSlide {
  id: string;
  index: string;
  title: string;
  imageUri: string;
  linkLabel?: string;
  onPress?: () => void;
}

export interface EditorialHeroCarouselProps {
  slides: EditorialHeroSlide[];
  screenPadding?: number;
}

const SCREEN_PAD = 20;
const SLIDE_GAP = 12;

export const EditorialHeroCarousel = ({
  slides,
  screenPadding = SCREEN_PAD,
}: EditorialHeroCarouselProps) => {
  const theme = useTheme();
  const scrollRef = useRef<ScrollView>(null);
  const [active, setActive] = useState(0);

  const screenWidth = Dimensions.get('window').width;
  const slideWidth = screenWidth - screenPadding * 2;
  const snapInterval = slideWidth + SLIDE_GAP;

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const next = Math.round(offsetX / snapInterval);
    if (next !== active && next >= 0 && next < slides.length) {
      setActive(next);
    }
  };

  return (
    <View style={heroCarouselSheet.wrap}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled={false}
        snapToInterval={snapInterval}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={heroCarouselSheet.scroll}
        onScroll={onScroll}
        scrollEventThrottle={16}
        directionalLockEnabled
        alwaysBounceVertical={false}
        bounces
      >
        {slides.map((slide, idx) => (
          <Pressable
            key={slide.id}
            onPress={slide.onPress}
            style={[
              heroCarouselSheet.slide,
              {
                width: slideWidth,
                marginRight: idx === slides.length - 1 ? 0 : SLIDE_GAP,
              },
            ]}
            accessibilityRole="link"
            accessibilityLabel={`${slide.index}, ${slide.title}`}
            haptic="selection"
            pressedScale={theme.motion.scale.pressTight}
          >
            <Text
              variant="eyebrowS"
              color="inkMuted"
              style={heroCarouselSheet.eyebrow}
            >
              {slide.index}
            </Text>
            <View
              style={[
                heroCarouselSheet.photoBox,
                { backgroundColor: theme.colors.placeholderBg },
              ]}
            >
              <FastImage
                source={{ uri: slide.imageUri }}
                style={heroCarouselSheet.photo}
                resizeMode={FastImage.resizeMode.cover}
              />
            </View>
            <Text
              variant="editorialM"
              color="ink"
              style={heroCarouselSheet.title}
            >
              {slide.title}
            </Text>
            {slide.linkLabel ? (
              <Text
                variant="linkS"
                color="inkMuted"
                style={heroCarouselSheet.link}
              >
                {slide.linkLabel}
              </Text>
            ) : null}
          </Pressable>
        ))}
      </ScrollView>
      <View style={heroCarouselSheet.pagerRow}>
        {slides.map((slide, idx) => (
          <View
            key={slide.id}
            style={[
              heroCarouselSheet.pagerDot,
              {
                backgroundColor:
                  idx === active ? theme.colors.ink : theme.colors.line,
              },
            ]}
          />
        ))}
      </View>
    </View>
  );
};
