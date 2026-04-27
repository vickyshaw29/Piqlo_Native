import React from 'react';
import { View } from 'react-native';

import { Icon, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { Button } from '../Button';
import { buildContainer, emptySheet } from '../EmptyState/EmptyState.styles';

export interface ErrorStateProps {
  title?: string;
  body?: string;
  onRetry?: () => void;
}

export const ErrorState = ({
  title = 'Something went wrong',
  body = 'Please try again in a moment.',
  onRetry,
}: ErrorStateProps) => {
  const theme = useTheme();

  return (
    <View style={buildContainer(theme)}>
      <View style={emptySheet.iconWrap}>
        <Icon name="WarningCircle" size="xl" weight="light" color="error" />
      </View>
      <Text variant="headingM" align="center">
        {title}
      </Text>
      <Text variant="bodyM" color="inkMuted" style={emptySheet.body}>
        {body}
      </Text>
      {onRetry ? (
        <View style={emptySheet.ctaWrap}>
          <Button label="Try again" onPress={onRetry} variant="secondary" />
        </View>
      ) : null}
    </View>
  );
};
