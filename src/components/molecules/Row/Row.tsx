import React from 'react';
import { View, type ViewStyle } from 'react-native';

import { Icon, type IconName, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { ColorKey } from '@/theme';

import { buildContainer, rowSheet } from './Row.styles';

export interface RowProps {
  label: string;
  value?: string;
  helper?: string;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  onPress?: () => void;
  destructive?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Row = ({
  label,
  value,
  helper,
  leadingIcon,
  trailingIcon = 'CaretRight',
  onPress,
  destructive,
  disabled,
  style,
}: RowProps) => {
  const theme = useTheme();
  const labelColor: ColorKey = destructive ? 'error' : 'ink';
  const isPressable = Boolean(onPress);

  const content = (
    <>
      {leadingIcon ? (
        <View style={rowSheet.leadingWrap}>
          <Icon name={leadingIcon} size="sm" color={labelColor} />
        </View>
      ) : null}
      <View style={rowSheet.centerCol}>
        <Text variant="bodyM" color={labelColor}>
          {label}
        </Text>
        {helper ? (
          <Text variant="bodyS" color="inkMuted">
            {helper}
          </Text>
        ) : null}
      </View>
      {value || trailingIcon ? (
        <View style={rowSheet.trailingWrap}>
          {value ? (
            <Text variant="bodyM" color="inkMuted">
              {value}
            </Text>
          ) : null}
          {trailingIcon && isPressable ? (
            <Icon name={trailingIcon} size="sm" color="inkFaint" />
          ) : null}
        </View>
      ) : null}
    </>
  );

  if (isPressable) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={[buildContainer(theme), style]}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        haptic="selection"
      >
        {content}
      </Pressable>
    );
  }

  return <View style={[buildContainer(theme), style]}>{content}</View>;
};
