import React from 'react';
import { View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { editorialCardSheet } from './EditorialCard.styles';

export interface EditorialCardProps {
  eyebrow: string;
  title: string;
  body?: string;
  linkLabel?: string;
  imageUri: string;
  onPress?: () => void;
}

export const EditorialCard = ({
  eyebrow,
  title,
  body,
  linkLabel,
  imageUri,
  onPress,
}: EditorialCardProps) => {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        editorialCardSheet.wrap,
        { backgroundColor: theme.colors.placeholderFigure },
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${eyebrow}: ${title}`}
      haptic="selection"
      pressedScale={theme.motion.scale.pressTight}
    >
      <FastImage
        source={{ uri: imageUri }}
        style={editorialCardSheet.image}
        resizeMode={FastImage.resizeMode.cover}
      />
      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.6)']}
        style={editorialCardSheet.gradient}
        pointerEvents="none"
      />
      <View style={editorialCardSheet.content}>
        <Text variant="eyebrowS" color="inkInverse">
          {eyebrow}
        </Text>
        <Text variant="displayM" color="inkInverse" style={editorialCardSheet.title}>
          {title}
        </Text>
        {body ? (
          <Text variant="bodyM" color="inkInverse" style={editorialCardSheet.body}>
            {body}
          </Text>
        ) : null}
        {linkLabel ? (
          <Text variant="labelM" color="inkInverse" style={editorialCardSheet.link} underline>
            {linkLabel}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
};
