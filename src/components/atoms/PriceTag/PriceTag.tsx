import React from 'react';
import { View, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme';

import { buildContainer, sizeMap, strikeStyle } from './PriceTag.styles';
import { Text } from '../Text';

export interface PriceTagProps {
  amount: number;
  original?: number;
  currency?: string;
  locale?: string;
  size?: 'sm' | 'md' | 'lg';
  showDiscount?: boolean;
  align?: 'left' | 'right';
  style?: ViewStyle;
}

const formatCurrency = (value: number, currency: string, locale: string): string => {
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(0)}`;
  }
};

export const PriceTag = ({
  amount,
  original,
  currency = 'INR',
  locale = 'en-IN',
  size = 'md',
  showDiscount = true,
  align = 'left',
  style,
}: PriceTagProps) => {
  const theme = useTheme();
  const variant = sizeMap[size];
  const onSale = typeof original === 'number' && original > amount;
  const discount = onSale && original ? Math.round(((original - amount) / original) * 100) : 0;
  const containerStyle = buildContainer(theme, align);

  return (
    <View style={[containerStyle, style]}>
      <Text variant={variant} color={onSale ? 'sale' : 'ink'}>
        {formatCurrency(amount, currency, locale)}
      </Text>
      {onSale && original ? (
        <Text variant={variant} color="saleStrike" style={strikeStyle}>
          {formatCurrency(original, currency, locale)}
        </Text>
      ) : null}
      {onSale && showDiscount && discount > 0 ? (
        <Text variant="labelS" color="sale">
          {`${discount}% OFF`}
        </Text>
      ) : null}
    </View>
  );
};
