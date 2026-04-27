import React, { useState } from 'react';
import { View } from 'react-native';
import { FlashList, type ListRenderItem } from '@shopify/flash-list';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Chip, Pressable, Screen, Text } from '@/components/atoms';
import { SearchBar } from '@/components/molecules';
import { ProductCard, StickyCTA } from '@/components/organisms';
import { mockProducts } from '@/mock';
import { useTheme } from '@/theme';
import type { SearchStackParamList } from '@/types/navigation';
import type { Product } from '@/types/domain';

import { resultsSheet } from './SearchResults.styles';

type Props = NativeStackScreenProps<SearchStackParamList, 'SearchResults'>;

const SUGGESTIONS = ['Wedding', 'Occasionwear', 'Tailoring', 'Indian craft'];

export const SearchResults = ({ route, navigation }: Props) => {
  const theme = useTheme();
  const [q, setQ] = useState(route.params.query);
  const lowered = q.toLowerCase();
  const results = mockProducts.filter(
    (p) =>
      p.title.toLowerCase().includes(lowered) ||
      p.designer.name.toLowerCase().includes(lowered) ||
      p.category.includes(lowered),
  );
  const hasResults = results.length > 0;

  const matchedDesigner = results.find(
    (p) => p.designer.name.toLowerCase() === lowered,
  )?.designer.name;

  const renderItem: ListRenderItem<Product> = ({ item }) => (
    <View style={resultsSheet.cell}>
      <ProductCard
        product={item}
        onPress={() => undefined}
        onWishlist={() => undefined}
      />
    </View>
  );

  return (
    <Screen padded={false} bg="canvas">
      <View style={resultsSheet.topRow}>
        <View style={resultsSheet.searchWrap}>
          <SearchBar value={q} onChangeText={setQ} />
        </View>
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Cancel"
          haptic="selection"
          hitSlop={theme.hitSlop}
        >
          <Text variant="eyebrowM" color="ink">
            CANCEL
          </Text>
        </Pressable>
      </View>
      {hasResults ? (
        <>
          <View
            style={[
              resultsSheet.countRow,
              { borderBottomColor: theme.colors.line },
            ]}
          >
            <Text variant="eyebrowS" color="ink">
              {`${results.length} RESULTS${matchedDesigner ? ` · ${matchedDesigner.toUpperCase()}` : ''}`}
            </Text>
            {matchedDesigner ? (
              <Pressable
                onPress={() => undefined}
                hitSlop={theme.hitSlop}
                accessibilityRole="button"
                accessibilityLabel="View brand"
                haptic="selection"
              >
                <Text variant="eyebrowS" color="inkMuted">
                  VIEW BRAND
                </Text>
              </Pressable>
            ) : null}
          </View>
          <FlashList
            data={results}
            renderItem={renderItem}
            keyExtractor={(p) => p.id}
            numColumns={3}
            ItemSeparatorComponent={() => <View style={resultsSheet.separator} />}
            contentContainerStyle={{ paddingBottom: 120 }}
          />
          <StickyCTA
            primaryLabel="SORT BY"
            onPrimary={() => undefined}
            secondaryLabel="FILTERS"
            onSecondary={() => undefined}
            layout="split"
          />
        </>
      ) : (
        <View style={resultsSheet.empty}>
          <Text variant="editorialM" color="ink" style={resultsSheet.emptyTitle}>
            No matches.
          </Text>
          <Text
            variant="bodyM"
            color="inkMuted"
            style={resultsSheet.emptyBody}
          >
            We do not carry that yet. Try a related term, or browse occasionwear.
          </Text>
          <View style={resultsSheet.suggestionWrap}>
            <Text variant="eyebrowS" color="inkMuted" style={resultsSheet.suggestionTitle}>
              TRY INSTEAD
            </Text>
            <View style={resultsSheet.suggestionRow}>
              {SUGGESTIONS.map((s) => (
                <Chip
                  key={s}
                  label={s}
                  size="sm"
                  onPress={() => setQ(s)}
                />
              ))}
            </View>
          </View>
        </View>
      )}
    </Screen>
  );
};
