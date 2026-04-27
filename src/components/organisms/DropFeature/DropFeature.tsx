import React, { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { dropFeatureSheet } from './DropFeature.styles';

const pad = (n: number): string => n.toString().padStart(2, '0');

const formatRemaining = (ms: number): string => {
  if (ms <= 0) return '00 : 00 : 00 : 00';
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(days)} : ${pad(hours)} : ${pad(minutes)} : ${pad(seconds)}`;
};

export interface DropFeatureProps {
  schedule: string;
  title: string;
  endsAt: number;
  countdownLabel?: string;
  onPress?: () => void;
}

export const DropFeature = ({
  schedule,
  title,
  endsAt,
  countdownLabel = 'OPENS IN',
  onPress,
}: DropFeatureProps) => {
  const theme = useTheme();
  const [remaining, setRemaining] = useState(endsAt - Date.now());

  useEffect(() => {
    const t = setInterval(() => setRemaining(endsAt - Date.now()), 1000);
    return () => clearInterval(t);
  }, [endsAt]);

  return (
    <Pressable
      onPress={onPress}
      style={[
        dropFeatureSheet.wrap,
        { backgroundColor: theme.colors.ink },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Drop: ${title}`}
      haptic="selection"
      pressedScale={theme.motion.scale.pressTight}
    >
      <Text variant="eyebrowS" color="inkInverse">
        {schedule}
      </Text>
      <Text
        variant="editorialM"
        color="inkInverse"
        style={dropFeatureSheet.title}
      >
        {title}
      </Text>
      <View style={dropFeatureSheet.bottomRow}>
        <Text variant="eyebrowS" color="inkFaint">
          {countdownLabel}
        </Text>
        <Text
          color="inkInverse"
          style={[
            dropFeatureSheet.countdown,
            { color: theme.colors.inkInverse },
          ]}
        >
          {formatRemaining(remaining)}
        </Text>
      </View>
    </Pressable>
  );
};
