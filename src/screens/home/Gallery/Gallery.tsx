import React, { useRef, useState } from 'react';
import { Dimensions, ScrollView, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { HomeStackParamList } from '@/types/navigation';

import { gallerySheet } from './Gallery.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'Gallery'>;

const { width, height } = Dimensions.get('window');

export const Gallery = ({ route, navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { images, initialIndex = 0 } = route.params;
  const [active, setActive] = useState(initialIndex);
  const scrollRef = useRef<ScrollView>(null);

  const goTo = (index: number) => {
    setActive(index);
    scrollRef.current?.scrollTo({ x: width * index, animated: true });
  };

  return (
    <View style={gallerySheet.flex}>
      <View style={[gallerySheet.topNav, { paddingTop: insets.top }]}>
        <View style={gallerySheet.navSlot}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Close gallery"
            haptic="selection"
          >
            <Text variant="eyebrowM" color="inkInverse">
              CLOSE
            </Text>
          </Pressable>
        </View>
        <Text variant="eyebrowM" color="inkInverse">
          {`${active + 1} / ${images.length}`}
        </Text>
        <View style={gallerySheet.navSlotEnd}>
          <Pressable
            onPress={() => undefined}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Share image"
            haptic="selection"
          >
            <Text variant="eyebrowM" color="inkInverse">
              SHARE
            </Text>
          </Pressable>
        </View>
      </View>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentOffset={{ x: width * initialIndex, y: 0 }}
        onMomentumScrollEnd={(e) =>
          setActive(Math.round(e.nativeEvent.contentOffset.x / width))
        }
        scrollEventThrottle={16}
      >
        {images.map((img) => (
          <FastImage
            key={img.id}
            source={{ uri: img.uri }}
            style={{ width, height }}
            resizeMode={FastImage.resizeMode.contain}
          />
        ))}
      </ScrollView>
      <View style={[gallerySheet.thumbStrip, { bottom: insets.bottom + 30 }]}>
        {images.map((img, i) => (
          <Pressable
            key={img.id}
            onPress={() => goTo(i)}
            style={[
              gallerySheet.thumb,
              i === active ? gallerySheet.thumbActive : gallerySheet.thumbInactive,
            ]}
            accessibilityRole="button"
            accessibilityLabel={`Image ${i + 1}`}
            haptic="selection"
          >
            <FastImage
              source={{ uri: img.uri }}
              style={gallerySheet.thumbImage}
              resizeMode={FastImage.resizeMode.cover}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
};
