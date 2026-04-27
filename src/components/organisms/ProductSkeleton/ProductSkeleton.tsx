import React from 'react';
import { View } from 'react-native';

import { Skeleton } from '@/components/atoms';

export interface ProductSkeletonProps {
  count?: number;
}

export const ProductSkeleton = ({ count = 6 }: ProductSkeletonProps) => (
  <View>
    {Array.from({ length: count }).map((_, i) => (
      <View key={i} style={{ marginBottom: 16 }}>
        <Skeleton height={280} radius="none" />
        <View style={{ marginTop: 8 }}>
          <Skeleton width="40%" height={10} />
          <View style={{ height: 6 }} />
          <Skeleton width="70%" height={12} />
          <View style={{ height: 6 }} />
          <Skeleton width="30%" height={14} />
        </View>
      </View>
    ))}
  </View>
);
