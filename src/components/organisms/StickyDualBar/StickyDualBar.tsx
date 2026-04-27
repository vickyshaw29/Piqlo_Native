import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import {
  STICKY_DUAL_BAR_HEIGHT,
  stickyDualBarSheet,
} from './StickyDualBar.styles';

export interface StickyDualBarProps {
  leftLabel: string;
  rightLabel: string;
  onLeft: () => void;
  onRight: () => void;
  respectSafeArea?: boolean;
}

export const StickyDualBar = ({
  leftLabel,
  rightLabel,
  onLeft,
  onRight,
  respectSafeArea = false,
}: StickyDualBarProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const safePad = respectSafeArea ? insets.bottom : 0;

  return (
    <View
      style={[
        stickyDualBarSheet.bar,
        {
          height: STICKY_DUAL_BAR_HEIGHT + safePad,
          paddingBottom: safePad,
          backgroundColor: theme.colors.ink,
        },
      ]}
    >
      <Pressable
        onPress={onLeft}
        style={stickyDualBarSheet.half}
        accessibilityRole="button"
        accessibilityLabel={leftLabel}
        haptic="impactLight"
        pressedScale={theme.motion.scale.pressLoud}
      >
        <Text variant="labelM" color="brandInverse">
          {leftLabel}
        </Text>
      </Pressable>
      <View
        style={[
          stickyDualBarSheet.divider,
          { backgroundColor: theme.colors.inkInverse },
        ]}
      />
      <Pressable
        onPress={onRight}
        style={stickyDualBarSheet.half}
        accessibilityRole="button"
        accessibilityLabel={rightLabel}
        haptic="impactLight"
        pressedScale={theme.motion.scale.pressLoud}
      >
        <Text variant="labelM" color="brandInverse">
          {rightLabel}
        </Text>
      </Pressable>
    </View>
  );
};
