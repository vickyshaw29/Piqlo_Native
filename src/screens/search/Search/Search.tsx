import React, { useState } from 'react';
import { View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Chip, Pressable, Screen, Text } from '@/components/atoms';
import { BrandCircle, SearchBar, SectionHeader } from '@/components/molecules';
import { mockDesigners } from '@/mock';
import { useTheme } from '@/theme';
import type { SearchStackParamList } from '@/types/navigation';

import { searchSheet } from './Search.styles';

type Props = NativeStackScreenProps<SearchStackParamList, 'Search'>;

const TRENDING = ['ALD', 'OFF-WHITE', 'RICK OWENS', 'SUPREME', 'MARGIELA', 'LEMAIRE', 'OUR LEGACY', 'JIL SANDER'];
const RECENT_DEFAULT = ['Lemaire', 'Box trouser', 'Cotton shirt', 'Tabi'];

export const Search = ({ navigation }: Props) => {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const [recent, setRecent] = useState<string[]>(RECENT_DEFAULT);
  const removeRecent = (term: string) =>
    setRecent((prev) => prev.filter((t) => t !== term));

  return (
    <Screen padded scroll bg="canvas">
      <View style={searchSheet.topRow}>
        <View style={searchSheet.flexInput}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            onSubmit={() => query && navigation.navigate('SearchResults', { query })}
            autoFocus
          />
        </View>
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Cancel search"
          haptic="selection"
          hitSlop={theme.hitSlop}
        >
          <Text variant="labelM" color="ink">
            CANCEL
          </Text>
        </Pressable>
      </View>

      {recent.length > 0 ? (
        <View style={searchSheet.section}>
          <SectionHeader title="RECENT" actionLabel="CLEAR" onAction={() => setRecent([])} />
          <View style={searchSheet.trendingRow}>
            {recent.map((r) => (
              <Chip
                key={r}
                label={r}
                size="sm"
                onPress={() => navigation.navigate('SearchResults', { query: r })}
                onRemove={() => removeRecent(r)}
              />
            ))}
          </View>
        </View>
      ) : null}

      <View style={searchSheet.section}>
        <SectionHeader title="TRENDING" />
        <View style={searchSheet.trendingRow}>
          {TRENDING.map((t) => (
            <Chip
              key={t}
              label={t}
              size="sm"
              onPress={() => navigation.navigate('SearchResults', { query: t })}
            />
          ))}
        </View>
      </View>

      <View style={searchSheet.section}>
        <SectionHeader title="POPULAR BRANDS" />
        <View style={searchSheet.brandRow}>
          {mockDesigners.slice(0, 6).map((d) => (
            <BrandCircle
              key={d.id}
              name={d.name}
              onPress={() => navigation.navigate('SearchResults', { query: d.name })}
            />
          ))}
        </View>
      </View>
    </Screen>
  );
};
