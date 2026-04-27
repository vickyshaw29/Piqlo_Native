import React, { useMemo } from 'react';
import { StatusBar, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useAuthStore } from '@/store';
import { useTheme } from '@/theme';
import type { OnboardingStackParamList } from '@/types/navigation';

import { buildOnboardHeroStyles } from './OnboardingHero.styles';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingHero'>;

const CURRENT_STEP = 1;
const TOTAL_STEPS = 6;

const formatStep = (step: number): string =>
  step.toString().padStart(2, '0');

const STEP_LABEL = `${formatStep(CURRENT_STEP)} / ${formatStep(TOTAL_STEPS)}`;

export const OnboardingHero = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const completeOnboarding = useAuthStore((s) => s.completeOnboarding);

  const totalLineWidth = screenWidth - theme.layout.screenPaddingH * 2;
  const lineFilledWidth = Math.round(
    (CURRENT_STEP / TOTAL_STEPS) * totalLineWidth,
  );
  const lineUnfilledWidth = totalLineWidth - lineFilledWidth;

  const styles = useMemo(
    () =>
      buildOnboardHeroStyles(
        theme,
        insets.top,
        insets.bottom,
        lineFilledWidth,
        lineUnfilledWidth,
      ),
    [theme, insets.top, insets.bottom, lineFilledWidth, lineUnfilledWidth],
  );

  const onSkip = () => completeOnboarding();
  const onStart = () => navigation.navigate('StyleDNA');

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={styles.progressWrap}>
        <View style={styles.progressTopRow}>
          <Text variant="eyebrowS" color="inkMuted">
            {STEP_LABEL}
          </Text>
          <Pressable
            onPress={onSkip}
            hitSlop={theme.hitSlopRow}
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
            haptic="impactLight"
            pressedScale={theme.motion.scale.press}
          >
            <Text variant="eyebrowS" color="inkMuted">
              SKIP
            </Text>
          </Pressable>
        </View>
        <View style={styles.progressLineRow}>
          <View style={styles.progressLineFilled} />
          <View style={styles.progressLineUnfilled} />
        </View>
      </View>
      <View style={styles.content}>
        <Text variant="editorial" color="ink" style={styles.headline}>
          Tell us how{'\n'}you dress.
        </Text>
        <Text variant="bodyM" color="inkMuted" style={styles.subtitle}>
          Six taps. We will get out of your way after.
        </Text>
      </View>
      <View style={styles.ctaBlock}>
        <Button
          label="START"
          variant="primary"
          size="md"
          style={styles.ctaButton}
          onPress={onStart}
        />
      </View>
    </View>
  );
};
