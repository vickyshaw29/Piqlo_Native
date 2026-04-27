import React, { useEffect } from 'react';
import { StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

import { splashSheet } from './Splash.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'Splash'>;

const HOLD_MS = 1200;
const FADE_MS = 320;

export const Splash = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: FADE_MS });
    const t = setTimeout(() => {
      navigation.replace('Welcome');
    }, HOLD_MS);
    return () => clearTimeout(t);
  }, [navigation, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={[splashSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <Animated.View style={[splashSheet.center, animatedStyle]}>
        <Text variant="eyebrowL" color="ink" style={splashSheet.mark}>
          PIQLO
        </Text>
      </Animated.View>
      <View style={[splashSheet.footer, { bottom: insets.bottom + 24 }]}>
        <Text variant="eyebrowS" color="inkFaint">
          ESTD MMXXVI · MUMBAI
        </Text>
      </View>
    </View>
  );
};
