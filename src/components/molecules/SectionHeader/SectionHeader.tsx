import React from 'react';
import { View } from 'react-native';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildContainer, sectionHeaderSheet } from './SectionHeader.styles';

export interface SectionHeaderProps {
  title: string;
  index?: string;
  actionLabel?: string;
  onAction?: () => void;
  variant?: 'eyebrow' | 'editorial';
}

export const SectionHeader = ({
  title,
  index,
  actionLabel,
  onAction,
  variant = 'eyebrow',
}: SectionHeaderProps) => {
  const theme = useTheme();
  const isEditorial = variant === 'editorial';
  const titleVariant = isEditorial ? 'eyebrowL' : 'eyebrowM';

  return (
    <View style={[buildContainer(theme), sectionHeaderSheet.row]}>
      <View style={sectionHeaderSheet.leadGroup}>
        {index ? (
          <>
            <Text variant="eyebrowS" color="inkMuted">
              {index}
            </Text>
            <View style={sectionHeaderSheet.indexSpacer} />
          </>
        ) : null}
        <Text variant={titleVariant} color="ink">
          {title}
        </Text>
      </View>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={theme.hitSlop} accessibilityRole="link" accessibilityLabel={actionLabel} haptic="selection">
          <Text variant="labelS" color="inkMuted">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};
