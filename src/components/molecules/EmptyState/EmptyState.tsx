import React from 'react';
import { View } from 'react-native';

import { Icon, type IconName, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { Button } from '../Button';
import { buildContainer, emptySheet } from './EmptyState.styles';

export interface EmptyStateProps {
  icon?: IconName;
  title: string;
  body?: string;
  ctaLabel?: string;
  onCta?: () => void;
}

export const EmptyState = ({ icon = 'ShoppingBag', title, body, ctaLabel, onCta }: EmptyStateProps) => {
  const theme = useTheme();

  return (
    <View style={buildContainer(theme)}>
      <View style={emptySheet.iconWrap}>
        <Icon name={icon} size="xl" weight="light" color="inkMuted" />
      </View>
      <Text variant="headingM" align="center">
        {title}
      </Text>
      {body ? (
        <Text variant="bodyM" color="inkMuted" style={emptySheet.body}>
          {body}
        </Text>
      ) : null}
      {ctaLabel && onCta ? (
        <View style={emptySheet.ctaWrap}>
          <Button label={ctaLabel} onPress={onCta} />
        </View>
      ) : null}
    </View>
  );
};
