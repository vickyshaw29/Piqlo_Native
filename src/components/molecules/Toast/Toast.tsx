import React from 'react';
import { View } from 'react-native';

import { Icon, type IconName, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildContainer, toastSheet } from './Toast.styles';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastProps {
  type?: ToastType;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const iconMap: Record<ToastType, IconName> = {
  success: 'CheckCircle',
  error: 'WarningCircle',
  info: 'Info',
};

export const Toast = ({ type = 'info', title, message, actionLabel, onAction }: ToastProps) => {
  const theme = useTheme();

  return (
    <View style={buildContainer(theme)}>
      <View style={toastSheet.iconWrap}>
        <Icon name={iconMap[type]} size="md" color="inkInverse" weight="fill" />
      </View>
      <View style={toastSheet.textCol}>
        <Text variant="labelM" color="inkInverse">
          {title}
        </Text>
        {message ? (
          <Text variant="bodyS" color="inkInverse">
            {message}
          </Text>
        ) : null}
      </View>
      {actionLabel ? (
        <Pressable
          onPress={onAction}
          style={toastSheet.actionWrap}
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          haptic="selection"
        >
          <Text variant="labelM" color="inkInverse">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};
