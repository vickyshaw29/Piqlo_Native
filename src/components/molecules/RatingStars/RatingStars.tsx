import React from 'react';
import { View } from 'react-native';

import { Icon, Text } from '@/components/atoms';
import type { IconSizeKey } from '@/theme';

import { ratingSheet } from './RatingStars.styles';

export interface RatingStarsProps {
  value: number;
  count?: number;
  size?: IconSizeKey;
}

export const RatingStars = ({ value, count, size = 'sm' }: RatingStarsProps) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <View style={ratingSheet.row}>
      {stars.map((star) => {
        const filled = value >= star - 0.25;
        return (
          <View key={star} style={ratingSheet.star}>
            <Icon name="Star" size={size} weight={filled ? 'fill' : 'regular'} color="ink" />
          </View>
        );
      })}
      {typeof count === 'number' ? (
        <Text variant="bodyS" color="inkMuted" style={ratingSheet.count}>
          {`(${count})`}
        </Text>
      ) : null}
    </View>
  );
};
