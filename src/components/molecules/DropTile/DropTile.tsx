import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { dropTileSheet } from './DropTile.styles';

const pad = (n: number): string => n.toString().padStart(2, '0');

const formatRemaining = (ms: number): string => {
  if (ms <= 0) return '00 : 00 : 00';
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (days > 0) return `${pad(days)}d ${pad(hours)}h ${pad(minutes)}m`;
  return `${pad(hours)} : ${pad(minutes)} : ${pad(seconds)}`;
};

export interface DropTileProps {
  title: string;
  eyebrow: string;
  imageUri: string;
  endsAt: number;
  isLive?: boolean;
  onPress?: () => void;
}

export const DropTile = ({
  title,
  eyebrow,
  imageUri,
  endsAt,
  isLive = false,
  onPress,
}: DropTileProps) => {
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
        dropTileSheet.wrap,
        { backgroundColor: theme.colors.placeholderFigure },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`Drop: ${title}`}
      haptic="selection"
      pressedScale={theme.motion.scale.pressTight}
    >
      <FastImage
        source={{ uri: imageUri }}
        style={dropTileSheet.image}
        resizeMode={FastImage.resizeMode.cover}
      />
      <View
        style={[
          dropTileSheet.scrim,
          { backgroundColor: theme.colors.photoTint },
        ]}
      />
      <View style={dropTileSheet.topRow}>
        <View style={dropTileSheet.liveRow}>
          {isLive ? (
            <View
              style={[
                dropTileSheet.liveDot,
                { backgroundColor: theme.colors.sale },
              ]}
            />
          ) : null}
          <Text variant="eyebrowS" color="inkInverse">
            {eyebrow}
          </Text>
        </View>
        <Text variant="eyebrowS" color="inkInverse">
          {isLive ? 'ENDS IN' : 'STARTS IN'}
        </Text>
      </View>
      <View style={dropTileSheet.bottomRow}>
        <Text variant="displayM" color="inkInverse">
          {title}
        </Text>
        <Text variant="mono" color="inkInverse" style={dropTileSheet.countdown}>
          {formatRemaining(remaining)}
        </Text>
      </View>
    </Pressable>
  );
};
