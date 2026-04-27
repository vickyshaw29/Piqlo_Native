import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { stepperSheet } from './OnboardingStepper.styles';

const TOTAL_STEPS = 6;
const PROGRESS_DURATION = 320;

export interface OnboardingStepperProps {
  step: number;
  total?: number;
  onSkip?: () => void;
}

export const OnboardingStepper = ({
  step,
  total = TOTAL_STEPS,
  onSkip,
}: OnboardingStepperProps) => {
  const theme = useTheme();
  const progress = useSharedValue(step / total);

  useEffect(() => {
    progress.value = withTiming(step / total, { duration: PROGRESS_DURATION });
  }, [progress, step, total]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const stepLabel = `${step.toString().padStart(2, '0')}/${total
    .toString()
    .padStart(2, '0')}`;

  return (
    <View style={stepperSheet.wrap}>
      <View style={stepperSheet.row}>
        <Text variant="eyebrowM" color="ink">
          {stepLabel}
        </Text>
        {onSkip ? (
          <Pressable
            onPress={onSkip}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Skip onboarding"
            haptic="selection"
          >
            <Text variant="eyebrowM" color="inkMuted">
              SKIP
            </Text>
          </Pressable>
        ) : null}
      </View>
      <View
        style={[
          stepperSheet.track,
          { backgroundColor: theme.colors.progressTrack },
        ]}
      >
        <Animated.View
          style={[
            stepperSheet.fill,
            fillStyle,
            { backgroundColor: theme.colors.ink },
          ]}
        />
      </View>
    </View>
  );
};
