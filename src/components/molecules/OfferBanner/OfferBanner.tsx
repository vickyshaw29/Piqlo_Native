import React, { useState } from 'react';
import Animated, { FadeInUp, FadeOut } from 'react-native-reanimated';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { offerBannerSheet } from './OfferBanner.styles';

export interface OfferBannerProps {
  message: string;
  onDismiss?: () => void;
  dismissible?: boolean;
}

export const OfferBanner = ({
  message,
  onDismiss,
  dismissible = true,
}: OfferBannerProps) => {
  const theme = useTheme();
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  const handleDismiss = () => {
    setVisible(false);
    onDismiss?.();
  };

  return (
    <Animated.View
      entering={FadeInUp.duration(320)}
      exiting={FadeOut.duration(200)}
      style={[
        offerBannerSheet.wrap,
        { backgroundColor: theme.colors.accentSoft },
      ]}
    >
      <Text
        variant="bodyS"
        color="accentSoftInk"
        style={offerBannerSheet.body}
        numberOfLines={2}
      >
        {message}
      </Text>
      {dismissible ? (
        <Pressable
          onPress={handleDismiss}
          hitSlop={theme.hitSlop}
          accessibilityRole="button"
          accessibilityLabel="Dismiss offer"
          haptic="selection"
          style={offerBannerSheet.closeHit}
        >
          <Icon name="X" size="sm" color="accentSoftInk" />
        </Pressable>
      ) : null}
    </Animated.View>
  );
};
