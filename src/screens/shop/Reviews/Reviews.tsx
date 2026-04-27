import React, { useMemo, useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Icon, Pressable, Text } from '@/components/atoms';
import { mockProducts, mockReviews } from '@/mock';
import { useCartStore } from '@/store';
import { useTheme } from '@/theme';
import type { Review } from '@/types/domain';
import type { SearchStackParamList } from '@/types/navigation';

import { reviewsSheet } from './Reviews.styles';

type Props = NativeStackScreenProps<SearchStackParamList, 'Reviews'>;
type Tone = 'all' | 'positive' | 'neutral' | 'negative';

const TABS: { key: Tone; label: string }[] = [
  { key: 'all', label: 'ALL' },
  { key: 'positive', label: 'POSITIVE' },
  { key: 'neutral', label: 'NEUTRAL' },
  { key: 'negative', label: 'NEGATIVE' },
];

const filterByTone = (reviews: Review[], tone: Tone): Review[] => {
  if (tone === 'all') return reviews;
  if (tone === 'positive') return reviews.filter((r) => r.rating >= 4);
  if (tone === 'neutral') return reviews.filter((r) => r.rating === 3);
  return reviews.filter((r) => r.rating <= 2);
};

interface ReviewRowProps {
  review: Review;
}

const ReviewRow = ({ review }: ReviewRowProps) => {
  const theme = useTheme();
  return (
    <View
      style={[
        reviewsSheet.reviewWrap,
        { borderBottomColor: theme.colors.line },
      ]}
    >
      <View style={reviewsSheet.topRow}>
        <Text variant="eyebrowS" color="ink">
          {review.authorName.toUpperCase()}
        </Text>
        <Text variant="eyebrowS" color="inkFaint">
          {new Date(review.createdAt)
            .toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })
            .toUpperCase()}
        </Text>
      </View>
      <View style={reviewsSheet.starsRow}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Icon
            key={n}
            name="Star"
            size="xs"
            color={n <= review.rating ? 'ink' : 'inkFaint'}
            weight={n <= review.rating ? 'fill' : 'regular'}
          />
        ))}
      </View>
      {review.title ? (
        <Text variant="headingS" color="ink" style={reviewsSheet.title}>
          {review.title}
        </Text>
      ) : null}
      <Text variant="bodyM" color="ink" style={reviewsSheet.body}>
        {review.body}
      </Text>
      {review.verified ? (
        <View style={reviewsSheet.verifiedRow}>
          <Icon name="SealCheck" size="xs" color="success" weight="fill" />
          <Text variant="eyebrowS" color="success">
            VERIFIED PURCHASE
          </Text>
        </View>
      ) : null}
    </View>
  );
};

export const Reviews = ({ navigation, route }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const itemCount = useCartStore((s) => s.itemCount());
  const [tone, setTone] = useState<Tone>('all');
  const visible = useMemo(() => filterByTone(mockReviews, tone), [tone]);
  const product = useMemo(
    () =>
      mockProducts.find((p) => p.id === route.params.productId) ??
      mockProducts[0],
    [route.params.productId],
  );
  const averageRating = useMemo(() => {
    if (mockReviews.length === 0) return 0;
    const sum = mockReviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / mockReviews.length;
  }, []);

  return (
    <View style={[reviewsSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View
          style={[
            reviewsSheet.topNav,
            { borderBottomColor: theme.colors.line },
          ]}
        >
          <View style={reviewsSheet.side}>
            <Pressable
              onPress={() => navigation.goBack()}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <Text variant="eyebrowM" color="ink">
                BACK
              </Text>
            </Pressable>
          </View>
          <View />
          <View style={reviewsSheet.rightSide}>
            <Pressable
              onPress={() => undefined}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel={`Bag, ${itemCount} items`}
            >
              <Text variant="eyebrowM" color="ink">{`BAG (${itemCount})`}</Text>
            </Pressable>
          </View>
        </View>
        <View style={reviewsSheet.productMeta}>
          <Text variant="eyebrowS" color="inkMuted">
            {`${product.designer.name.toUpperCase()} · ${product.title.toUpperCase()}`}
          </Text>
          <Text variant="editorialM" color="ink" style={reviewsSheet.productHeading}>
            Reviews
          </Text>
        </View>
        <View style={reviewsSheet.ratingRow}>
          <Text variant="displayM" color="ink" style={reviewsSheet.ratingNumber}>
            {averageRating.toFixed(1)}
          </Text>
          <View style={reviewsSheet.ratingMeta}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Icon
                key={n}
                name="Star"
                size="xs"
                color={n <= Math.round(averageRating) ? 'ink' : 'inkFaint'}
                weight={n <= Math.round(averageRating) ? 'fill' : 'regular'}
              />
            ))}
            <Text variant="eyebrowS" color="inkMuted">
              {`· ${mockReviews.length} REVIEWS`}
            </Text>
          </View>
        </View>
        <View
          style={[
            reviewsSheet.segmentedWrap,
            { borderColor: theme.colors.ink },
          ]}
        >
          {TABS.map((tab, i) => {
            const active = tone === tab.key;
            return (
              <React.Fragment key={tab.key}>
                {i > 0 ? (
                  <View
                    style={[
                      reviewsSheet.segmentDivider,
                      { backgroundColor: theme.colors.ink },
                    ]}
                  />
                ) : null}
                <Pressable
                  onPress={() => setTone(tab.key)}
                  style={[
                    reviewsSheet.segmentItem,
                    { backgroundColor: active ? theme.colors.ink : 'transparent' },
                  ]}
                  accessibilityRole="tab"
                  accessibilityLabel={tab.label}
                  accessibilityState={{ selected: active }}
                  haptic="selection"
                >
                  <Text
                    variant="eyebrowS"
                    color={active ? 'inkInverse' : 'ink'}
                  >
                    {tab.label}
                  </Text>
                </Pressable>
              </React.Fragment>
            );
          })}
        </View>
      </View>
      <ScrollView
        style={reviewsSheet.flex}
        showsVerticalScrollIndicator={false}
      >
        {visible.map((r) => (
          <ReviewRow key={r.id} review={r} />
        ))}
      </ScrollView>
    </View>
  );
};
