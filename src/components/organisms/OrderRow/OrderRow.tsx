import React from 'react';
import { View } from 'react-native';

import { Image, PriceTag, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { Order } from '@/types/domain';

import { buildContainer, orderRowSheet } from './OrderRow.styles';

export interface OrderRowProps {
  order: Order;
  onPress?: () => void;
}

const formatDate = (iso: string): string => {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
};

const statusLabel = (status: Order['status']): string => status.toUpperCase();

export const OrderRow = ({ order, onPress }: OrderRowProps) => {
  const theme = useTheme();
  const previewImages = order.items.slice(0, 4);

  return (
    <Pressable
      onPress={onPress}
      style={buildContainer(theme)}
      accessibilityRole="button"
      accessibilityLabel={`Order ${order.orderNumber}`}
      haptic="selection"
    >
      <View style={orderRowSheet.topRow}>
        <Text variant="eyebrowS" color="inkMuted">
          {formatDate(order.placedAt)}
        </Text>
        <Text variant="labelS" color="ink">
          {statusLabel(order.status)}
        </Text>
      </View>
      <View style={orderRowSheet.metaRow}>
        <Text variant="bodyM" color="ink">
          {`Order ${order.orderNumber}`}
        </Text>
        <PriceTag amount={order.total} currency={order.currency} size="sm" />
      </View>
      <View style={orderRowSheet.thumbsRow}>
        {previewImages.map((it) => (
          <View key={it.productId} style={orderRowSheet.thumb}>
            <Image source={{ uri: it.imageUri }} aspectRatio={3 / 4} width="100%" />
          </View>
        ))}
      </View>
    </Pressable>
  );
};
