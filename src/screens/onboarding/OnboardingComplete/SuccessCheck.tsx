import React, { useEffect } from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);

const SIZE = 96;
const RADIUS = 42;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const CHECK_PATH = 'M30 50 L44 64 L70 36';
const CHECK_LENGTH = 60;

export interface SuccessCheckProps {
  size?: number;
  color: string;
}

export const SuccessCheck = ({ size = SIZE, color }: SuccessCheckProps) => {
  const ringProgress = useSharedValue(CIRCUMFERENCE);
  const checkProgress = useSharedValue(CHECK_LENGTH);

  useEffect(() => {
    ringProgress.value = withTiming(0, {
      duration: 480,
      easing: Easing.out(Easing.cubic),
    });
    checkProgress.value = withTiming(0, {
      duration: 240,
      easing: Easing.out(Easing.cubic),
    });
  }, [ringProgress, checkProgress]);

  const ringAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: ringProgress.value,
  }));

  const checkAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: checkProgress.value,
  }));

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <AnimatedCircle
        cx={50}
        cy={50}
        r={RADIUS}
        stroke={color}
        strokeWidth={2}
        fill="none"
        strokeDasharray={CIRCUMFERENCE}
        animatedProps={ringAnimatedProps}
        strokeLinecap="round"
        rotation={-90}
        origin="50, 50"
      />
      <AnimatedPath
        d={CHECK_PATH}
        stroke={color}
        strokeWidth={2.5}
        fill="none"
        strokeDasharray={CHECK_LENGTH}
        animatedProps={checkAnimatedProps}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
