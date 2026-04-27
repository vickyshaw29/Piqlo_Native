import React from 'react';
import { ScrollView, StatusBar, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { AccountStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AccountStackParamList, 'PaymentMethods'>;

interface MethodRow {
  id: string;
  label: string;
  subLabel: string;
  expiry?: string;
  isDefault?: boolean;
}

const METHODS: MethodRow[] = [
  { id: 'upi-hdfc', label: 'UPI', subLabel: 'vicky@okhdfc', isDefault: true },
  { id: 'visa-4821', label: 'CARDS', subLabel: 'HDFC Visa **** 4821 · exp 09/28' },
  { id: 'amex-0021', label: 'CARDS', subLabel: 'AmEx **** 0021 · exp 02/27' },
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
  scroll: { paddingHorizontal: 20, paddingBottom: 32 },
  hero: { paddingTop: 16, paddingBottom: 24 },
  heroTitle: { marginTop: 12 },
  row: {
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  rowMeta: {
    flexDirection: 'column',
  },
  rowTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  rowDefaultBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
  },
  rowSub: {
    marginTop: 10,
  },
  addRow: {
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
});

export const PaymentMethods = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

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
            PAYMENT
          </Text>
          <View style={styles.rightSide}>
            <Pressable
              onPress={() => undefined}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel="Add new method"
              haptic="selection"
            >
              <Text variant="eyebrowM" color="ink">
                ADD
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text variant="eyebrowS" color="inkMuted">
            ACCOUNT · PAYMENT
          </Text>
          <Text variant="editorial" color="ink" style={styles.heroTitle}>
            Saved methods.
          </Text>
        </View>
        {METHODS.map((m) => (
          <View
            key={m.id}
            style={[styles.row, { borderTopColor: theme.colors.line }]}
          >
            <View style={styles.rowMeta}>
              <View style={styles.rowTagRow}>
                <Text variant="eyebrowXS" color="ink">
                  {m.label}
                </Text>
                {m.isDefault ? (
                  <View
                    style={[
                      styles.rowDefaultBadge,
                      { borderColor: theme.colors.ink },
                    ]}
                  >
                    <Text variant="eyebrowXS" color="ink">
                      DEFAULT
                    </Text>
                  </View>
                ) : null}
              </View>
              <Text
                variant="bodyM"
                color="ink"
                style={styles.rowSub}
              >
                {m.subLabel}
              </Text>
            </View>
            <Pressable
              onPress={() => undefined}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel={`Edit ${m.label}`}
              haptic="selection"
            >
              <Text variant="eyebrowS" color="inkMuted">
                EDIT
              </Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};
