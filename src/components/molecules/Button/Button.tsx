import React from 'react';
import { ActivityIndicator, View, type ViewStyle } from 'react-native';

import { Icon, type IconName, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import {
  buildContainer,
  buttonSheet,
  sizeMap,
  variantMap,
  type ButtonSize,
  type ButtonVariant,
} from './Button.styles';

export interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  accessibilityLabel?: string;
  style?: ViewStyle;
  haptic?: 'selection' | 'impactLight' | 'impactMedium' | 'impactHeavy' | 'none';
}

export const Button = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  fullWidth = true,
  leadingIcon,
  trailingIcon,
  accessibilityLabel,
  style,
  haptic = 'impactLight',
}: ButtonProps) => {
  const theme = useTheme();
  const container = buildContainer(theme, variant, size, fullWidth);
  const labelColor = variantMap[variant].label;
  const labelVariant = sizeMap[size].variant;
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      haptic={haptic}
      style={[buttonSheet.base, container, style]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      pressedScale={theme.motion.scale.pressLoud}
    >
      {loading ? (
        <ActivityIndicator color={theme.colors[labelColor]} size="small" />
      ) : (
        <>
          {leadingIcon ? (
            <View style={buttonSheet.iconLeft}>
              <Icon name={leadingIcon} size="sm" color={labelColor} />
            </View>
          ) : null}
          <Text variant={labelVariant} color={labelColor}>
            {label}
          </Text>
          {trailingIcon ? (
            <View style={buttonSheet.iconRight}>
              <Icon name={trailingIcon} size="sm" color={labelColor} />
            </View>
          ) : null}
        </>
      )}
    </Pressable>
  );
};
