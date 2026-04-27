import React from 'react';
import { View, type ViewStyle } from 'react-native';
import FastImage from '@d11/react-native-fast-image';

import { useTheme } from '@/theme';

import { avatarSheet, buildAvatarContainer } from './Avatar.styles';
import { Text } from '../Text';

export interface AvatarProps {
  uri?: string;
  name?: string;
  size?: number;
  ring?: boolean;
  style?: ViewStyle;
}

const initialsFromName = (name?: string): string => {
  if (!name) {
    return '?';
  }
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p.charAt(0).toUpperCase()).join('') || '?';
};

export const Avatar = ({ uri, name, size = 36, ring, style }: AvatarProps) => {
  const theme = useTheme();
  const containerStyle = buildAvatarContainer(theme, size, Boolean(ring));

  return (
    <View style={[containerStyle, style]}>
      {uri ? (
        <FastImage
          source={{ uri }}
          style={avatarSheet.fill}
          resizeMode={FastImage.resizeMode.cover}
        />
      ) : (
        <Text variant="labelM" color="inkMuted">
          {initialsFromName(name)}
        </Text>
      )}
    </View>
  );
};
