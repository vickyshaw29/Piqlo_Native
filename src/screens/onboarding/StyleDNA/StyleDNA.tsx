import React, { useState } from 'react';
import { StatusBar, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  FadeIn,
  FadeOut,
  Layout,
} from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { OnboardingStepper } from '@/components/molecules';
import { fashionImage } from '@/lib/imagery';
import { useTheme } from '@/theme';
import type { OnboardingStackParamList } from '@/types/navigation';

import { styleDNASheet } from './StyleDNA.styles';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'StyleDNA'>;

const CARDS = Array.from({ length: 6 }, (_, i) => ({
  a: `piqlo-dna-${i + 1}a-${(i + 1) * 11}`,
  b: `piqlo-dna-${i + 1}b-${(i + 1) * 17}`,
}));

export const StyleDNA = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);

  const onSkip = () => navigation.navigate('BodyType');

  const onChoose = () => {
    const next = index + 1;
    if (next >= CARDS.length) {
      navigation.navigate('BodyType');
      return;
    }
    setIndex(next);
  };

  const card = CARDS[index];
  const isLast = index === CARDS.length - 1;
  const eyebrowText = isLast ? 'LAST ONE' : null;

  return (
    <View style={[styleDNASheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <OnboardingStepper step={index + 1} onSkip={onSkip} />
      </View>
      <Animated.View
        key={`pair-${index}`}
        entering={FadeIn.duration(220)}
        exiting={FadeOut.duration(160)}
        layout={Layout}
        style={styleDNASheet.body}
      >
        <Pressable
          onPress={onChoose}
          style={[
            styleDNASheet.card,
            { backgroundColor: theme.colors.placeholderBg },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Option A"
          haptic="impactLight"
          pressedScale={theme.motion.scale.pressLoud}
        >
          <FastImage
            source={{ uri: fashionImage('styleDNA', card.a) }}
            style={styleDNASheet.cardImage}
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={styleDNASheet.cardOverlay}>
            <Text variant="eyebrowM" color="inkInverse">
              {eyebrowText ?? 'OPTION A'}
            </Text>
          </View>
        </Pressable>
        <Pressable
          onPress={onChoose}
          style={[
            styleDNASheet.card,
            { backgroundColor: theme.colors.placeholderBg },
          ]}
          accessibilityRole="button"
          accessibilityLabel="Option B"
          haptic="impactLight"
          pressedScale={theme.motion.scale.pressLoud}
        >
          <FastImage
            source={{ uri: fashionImage('styleDNA', card.b) }}
            style={styleDNASheet.cardImage}
            resizeMode={FastImage.resizeMode.cover}
          />
          <View style={styleDNASheet.cardOverlay}>
            <Text variant="eyebrowM" color="inkInverse">
              {eyebrowText ?? 'OPTION B'}
            </Text>
          </View>
        </Pressable>
      </Animated.View>
      <View
        style={[
          styleDNASheet.bottomBlock,
          { paddingBottom: insets.bottom + 12 },
        ]}
      >
        <Text variant="bodyS" color="inkFaint">
          Tap whichever feels more like you.
        </Text>
      </View>
    </View>
  );
};
