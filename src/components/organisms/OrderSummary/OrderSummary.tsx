import React from 'react';
import { View } from 'react-native';

import { Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildContainer, buildTotalRule, summarySheet } from './OrderSummary.styles';

const formatINR = (value: number): string => {
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `INR ${value}`;
  }
};

export interface OrderSummaryRow {
  label: string;
  value: number;
  helper?: string;
  free?: boolean;
}

export interface OrderSummaryProps {
  subtotal: number;
  shipping: number;
  tax?: number;
  discount?: number;
  total: number;
  freeShippingLabel?: string;
}

export const OrderSummary = ({
  subtotal,
  shipping,
  tax,
  discount,
  total,
  freeShippingLabel = 'FREE',
}: OrderSummaryProps) => {
  const theme = useTheme();

  return (
    <View style={buildContainer()}>
      <View style={summarySheet.row}>
        <Text variant="bodyM" color="inkMuted">
          Subtotal
        </Text>
        <Text variant="bodyM" color="ink">
          {formatINR(subtotal)}
        </Text>
      </View>
      <View style={summarySheet.row}>
        <Text variant="bodyM" color="inkMuted">
          Shipping
        </Text>
        <Text variant="bodyM" color="ink">
          {shipping === 0 ? freeShippingLabel : formatINR(shipping)}
        </Text>
      </View>
      {typeof tax === 'number' ? (
        <View style={summarySheet.row}>
          <Text variant="bodyM" color="inkMuted">
            Tax
          </Text>
          <Text variant="bodyM" color="ink">
            {formatINR(tax)}
          </Text>
        </View>
      ) : null}
      {typeof discount === 'number' && discount > 0 ? (
        <View style={summarySheet.row}>
          <Text variant="bodyM" color="inkMuted">
            Discount
          </Text>
          <Text variant="bodyM" color="sale">
            {`- ${formatINR(discount)}`}
          </Text>
        </View>
      ) : null}
      <View style={[buildTotalRule(theme), summarySheet.totalRow]}>
        <Text variant="labelL" color="ink">
          TOTAL
        </Text>
        <Text variant="priceL" color="ink">
          {formatINR(total)}
        </Text>
      </View>
    </View>
  );
};
