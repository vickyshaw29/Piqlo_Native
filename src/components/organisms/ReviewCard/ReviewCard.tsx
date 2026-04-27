import React from 'react';
import { View } from 'react-native';

import { Avatar, Icon, Text } from '@/components/atoms';
import { RatingStars } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { Review } from '@/types/domain';

import { buildContainer, reviewSheet } from './ReviewCard.styles';

export interface ReviewCardProps {
  review: Review;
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

export const ReviewCard = ({ review }: ReviewCardProps) => {
  const theme = useTheme();
  return (
    <View style={buildContainer(theme)}>
      <View style={reviewSheet.topRow}>
        <Avatar uri={review.authorAvatarUri} name={review.authorName} size={36} />
        <View style={reviewSheet.meta}>
          <Text variant="labelM" color="ink">
            {review.authorName}
          </Text>
          <Text variant="bodyS" color="inkMuted">
            {formatDate(review.createdAt)}
          </Text>
        </View>
      </View>
      <View style={reviewSheet.starsRow}>
        <RatingStars value={review.rating} />
      </View>
      {review.title ? (
        <View style={reviewSheet.body}>
          <Text variant="labelM">{review.title}</Text>
        </View>
      ) : null}
      <View style={reviewSheet.body}>
        <Text variant="bodyM" color="ink">
          {review.body}
        </Text>
      </View>
      {review.verified ? (
        <View style={reviewSheet.verifiedRow}>
          <Icon name="SealCheck" size="xs" color="success" weight="fill" />
          <Text variant="labelS" color="inkMuted">
            VERIFIED PURCHASE
          </Text>
        </View>
      ) : null}
    </View>
  );
};
