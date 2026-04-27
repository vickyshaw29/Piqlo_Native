import React from 'react';
import { ScrollView, StatusBar, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { AccountStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AccountStackParamList, 'AtelierTier'>;

const TIERS = [
  {
    key: 'silver',
    label: 'SILVER',
    range: '₹0 — ₹50,000 / year',
    perks: [
      'Free shipping over ₹2,500',
      '14-day returns',
      'Early-access drops 24h before launch',
    ],
  },
  {
    key: 'gold',
    label: 'GOLD',
    range: '₹50,000 — ₹2,00,000 / year',
    perks: [
      'Free shipping always',
      '30-day returns',
      '48h early-access drops',
      'Private sale access',
    ],
  },
  {
    key: 'atelier',
    label: 'ATELIER',
    range: '₹2,00,000+ / year',
    perks: [
      'Free shipping and free returns always',
      '7-day early-access drops',
      'Personal stylist DM',
      'Atelier-only capsules',
    ],
  },
];

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topNav: {
    height: 44,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  side: { minWidth: 64 },
  rightSide: { minWidth: 64, alignItems: 'flex-end' },
  scroll: { paddingBottom: 32 },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 24,
  },
  heroTitle: {
    marginTop: 12,
  },
  card: {
    marginHorizontal: 20,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  cardRange: {
    marginBottom: 16,
  },
  perkRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
  },
  bullet: {
    width: 4,
    height: 4,
    borderRadius: 999,
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
});

export const AtelierTier = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const currentTier = 'silver';

  return (
    <View style={[styles.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View
          style={[styles.topNav, { borderBottomColor: theme.colors.line }]}
        >
          <View style={styles.side}>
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
          <Text variant="eyebrowL" color="ink">
            ATELIER
          </Text>
          <View style={styles.rightSide} />
        </View>
      </View>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text variant="eyebrowS" color="inkMuted">
            ATELIER PROGRAMME
          </Text>
          <Text variant="editorial" color="ink" style={styles.heroTitle}>
            Quiet rewards for considered shoppers.
          </Text>
        </View>
        {TIERS.map((tier) => {
          const isCurrent = tier.key === currentTier;
          return (
            <View
              key={tier.key}
              style={[
                styles.card,
                {
                  borderColor: isCurrent
                    ? theme.colors.ink
                    : theme.colors.line,
                  backgroundColor: theme.colors.surface,
                },
              ]}
            >
              <View style={styles.cardTop}>
                <Text variant="eyebrowL" color="ink">
                  {tier.label}
                </Text>
                {isCurrent ? (
                  <Text variant="eyebrowS" color="success">
                    CURRENT TIER
                  </Text>
                ) : null}
              </View>
              <Text
                variant="bodyS"
                color="inkMuted"
                style={styles.cardRange}
              >
                {tier.range}
              </Text>
              {tier.perks.map((perk) => (
                <View key={perk} style={styles.perkRow}>
                  <View
                    style={[
                      styles.bullet,
                      { backgroundColor: theme.colors.ink },
                    ]}
                  />
                  <Text variant="bodyM" color="ink" style={{ flex: 1 }}>
                    {perk}
                  </Text>
                </View>
              ))}
            </View>
          );
        })}
        <View style={styles.footer}>
          <Text variant="bodyS" color="inkFaint">
            Spend resets every 12 months.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};
