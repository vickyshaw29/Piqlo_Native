import React from 'react';
import { View } from 'react-native';

import { Pressable, Text } from '@/components/atoms';
import { IconButton, type IconButtonProps } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { ColorKey } from '@/theme';

import { buildContainer, headerSheet } from './Header.styles';

export interface HeaderAction extends Omit<IconButtonProps, 'size'> {}

export interface HeaderProps {
  title?: string;
  subtitle?: string;
  variant?: 'text' | 'icon' | 'editorial';
  onBack?: () => void;
  backLabel?: string;
  actions?: HeaderAction[];
  rightLabel?: string;
  onRight?: () => void;
  rightDisabled?: boolean;
  transparent?: boolean;
  inverted?: boolean;
}

export const Header = ({
  title,
  subtitle,
  variant = 'icon',
  onBack,
  backLabel,
  actions,
  rightLabel,
  onRight,
  rightDisabled,
  transparent,
  inverted,
}: HeaderProps) => {
  const theme = useTheme();
  const baseColor: ColorKey = inverted ? 'inkInverse' : 'ink';
  const isText = variant === 'text';

  return (
    <View style={buildContainer(theme, Boolean(transparent))}>
      <View style={headerSheet.side}>
        {onBack ? (
          isText ? (
            <Pressable
              onPress={onBack}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              haptic="selection"
            >
              <Text variant="eyebrowM" color={baseColor}>
                {backLabel ?? 'BACK'}
              </Text>
            </Pressable>
          ) : (
            <IconButton
              iconName="CaretLeft"
              onPress={onBack}
              accessibilityLabel="Go back"
              color={baseColor}
              weight="bold"
            />
          )
        ) : null}
      </View>
      <View style={headerSheet.center}>
        {title ? (
          <Text variant={isText ? 'eyebrowM' : 'headingS'} color={baseColor} numberOfLines={1}>
            {title}
          </Text>
        ) : null}
        {subtitle ? (
          <Text variant="bodyS" color="inkMuted" numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={headerSheet.sideRight}>
        {rightLabel && onRight ? (
          <Pressable
            onPress={onRight}
            disabled={rightDisabled}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel={rightLabel}
            haptic="selection"
          >
            <Text
              variant="eyebrowM"
              color={rightDisabled ? 'inkFaint' : baseColor}
            >
              {rightLabel}
            </Text>
          </Pressable>
        ) : null}
        {actions?.map((action, idx) => (
          <View key={`${action.iconName}-${idx}`} style={idx > 0 ? headerSheet.trailingItem : undefined}>
            <IconButton {...action} color={action.color ?? baseColor} />
          </View>
        ))}
      </View>
    </View>
  );
};
