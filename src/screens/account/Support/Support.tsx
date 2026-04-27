import React, { useState } from 'react';
import { ScrollView, StatusBar, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { AccountStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AccountStackParamList, 'Support'>;

const FAQS = [
  { q: 'How do returns work?', a: 'Free 14-day returns on full-price items. Sale items are final. Initiate from Orders → choose item → Request return.' },
  { q: 'When will my order ship?', a: 'In-stock items ship within 24 hours. Drops ship within 48 hours of release. You will get an email at every stage.' },
  { q: 'How is the Atelier tier calculated?', a: 'Total spend across the last 12 months. Refreshed every April 1st. Discounts and gifts are not counted.' },
  { q: 'Do you ship internationally?', a: 'Currently India only. Singapore and UAE coming Q3.' },
  { q: 'How do I edit a placed order?', a: 'You can edit address and add gift wrap up to 2 hours after placing. After packing, contact support.' },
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
  scroll: { paddingHorizontal: 20, paddingBottom: 60 },
  hero: { paddingTop: 16, paddingBottom: 22 },
  heroTitle: { marginTop: 12 },
  contactRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 28,
  },
  contactCard: {
    flex: 1,
    padding: 16,
    borderWidth: 1,
  },
  contactCardActive: {
    borderWidth: 1,
  },
  contactValue: { marginTop: 8 },
  contactMeta: { marginTop: 8 },
  faqEyebrow: { marginBottom: 4 },
  faqRow: {
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  faqAnswer: {
    paddingBottom: 18,
  },
});

export const Support = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <View style={[styles.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View style={[styles.topNav, { borderBottomColor: theme.colors.line }]}>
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
          <View />
          <View style={styles.rightSide} />
        </View>
      </View>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text variant="eyebrowS" color="inkMuted">
            ACCOUNT
          </Text>
          <Text variant="editorial" color="ink" style={styles.heroTitle}>
            Support.
          </Text>
        </View>
        <View style={styles.contactRow}>
          <Pressable
            onPress={() => undefined}
            style={[styles.contactCard, styles.contactCardActive, { borderColor: theme.colors.ink }]}
            accessibilityRole="button"
            accessibilityLabel="Chat with us"
            haptic="selection"
          >
            <Text variant="eyebrowXS" color="ink">
              CHAT
            </Text>
            <Text variant="bodyM" color="ink" style={styles.contactValue}>
              Live · 9–9
            </Text>
            <Text variant="bodyS" color="inkMuted" style={styles.contactMeta}>
              Avg reply &lt; 2 min
            </Text>
          </Pressable>
          <Pressable
            onPress={() => undefined}
            style={[styles.contactCard, { borderColor: theme.colors.line }]}
            accessibilityRole="button"
            accessibilityLabel="Email support"
            haptic="selection"
          >
            <Text variant="eyebrowXS" color="ink">
              EMAIL
            </Text>
            <Text variant="bodyM" color="ink" style={styles.contactValue}>
              care@piqlo.in
            </Text>
            <Text variant="bodyS" color="inkMuted" style={styles.contactMeta}>
              Reply &lt; 24h
            </Text>
          </Pressable>
        </View>
        <Text variant="eyebrowS" color="inkMuted" style={styles.faqEyebrow}>
          FREQUENT QUESTIONS
        </Text>
        {FAQS.map((item, i) => {
          const open = openIndex === i;
          return (
            <View key={item.q}>
              <Pressable
                onPress={() => setOpenIndex(open ? null : i)}
                style={[styles.faqRow, { borderTopColor: theme.colors.line }]}
                accessibilityRole="button"
                accessibilityLabel={`${item.q} ${open ? 'collapse' : 'expand'}`}
                haptic="selection"
              >
                <Text variant="bodyM" color="ink">
                  {item.q}
                </Text>
                <Icon name={open ? 'Minus' : 'Plus'} size="sm" color="ink" weight="regular" />
              </Pressable>
              {open ? (
                <View style={styles.faqAnswer}>
                  <Text variant="bodyS" color="inkMuted">
                    {item.a}
                  </Text>
                </View>
              ) : null}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};
