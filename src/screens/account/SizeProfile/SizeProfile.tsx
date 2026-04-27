import React from 'react';
import { ScrollView, StatusBar, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { useProfileStore } from '@/store';
import { useTheme } from '@/theme';
import type { AccountStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AccountStackParamList, 'SizeProfile'>;

const BODY_TYPES = ['FLAT', 'AVERAGE', 'ROUND'] as const;
const TOPS = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;
const BOTTOMS = ['28', '30', '32', '34', '36', '38'] as const;
const SHOES = ['6', '7', '8', '9', '10', '11', '12'] as const;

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
  scroll: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 60 },
  hero: { marginBottom: 24 },
  heroTitle: { marginTop: 12 },
  bodyTypeRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
    marginBottom: 24,
  },
  bodyTypeCell: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  group: { marginBottom: 28 },
  groupLabel: { marginBottom: 12 },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    minWidth: 56,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
});

interface ChipRowProps {
  label: string;
  options: readonly string[];
  selected: string | null;
  onSelect: (value: string) => void;
}

const ChipRow = ({ label, options, selected, onSelect }: ChipRowProps) => {
  const theme = useTheme();
  return (
    <View style={styles.group}>
      <Text variant="eyebrowS" color="inkMuted" style={styles.groupLabel}>
        {label}
      </Text>
      <View style={styles.chipRow}>
        {options.map((opt) => {
          const isSelected = selected === opt;
          return (
            <Pressable
              key={opt}
              onPress={() => onSelect(opt)}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected
                    ? theme.colors.chipFillStrong
                    : theme.colors.chipFill,
                },
              ]}
              accessibilityRole="radio"
              accessibilityLabel={`${label} ${opt}`}
              accessibilityState={{ selected: isSelected }}
              haptic="selection"
              pressedScale={theme.motion.scale.pressTight}
            >
              <Text
                variant="labelM"
                color={isSelected ? 'inkInverse' : 'ink'}
              >
                {opt}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export const SizeProfile = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const sizes = useProfileStore((s) => s.sizes);
  const setSize = useProfileStore((s) => s.setSize);
  const bodyShape = useProfileStore((s) => s.bodyShape);
  const setBodyShape = useProfileStore((s) => s.setBodyShape);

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
          <View style={styles.rightSide}>
            <Pressable
              onPress={() => navigation.goBack()}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel="Save"
              haptic="selection"
            >
              <Text variant="eyebrowM" color="ink">
                SAVE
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
            ACCOUNT
          </Text>
          <Text variant="editorial" color="ink" style={styles.heroTitle}>
            Size profile.
          </Text>
        </View>
        <Text variant="eyebrowS" color="inkMuted" style={styles.groupLabel}>
          BODY TYPE
        </Text>
        <View style={styles.bodyTypeRow}>
          {BODY_TYPES.map((b) => {
            const active = bodyShape === b.toLowerCase();
            return (
              <Pressable
                key={b}
                onPress={() => setBodyShape(b.toLowerCase() as never)}
                style={[
                  styles.bodyTypeCell,
                  {
                    borderColor: active ? theme.colors.ink : theme.colors.line,
                    backgroundColor: active ? theme.colors.ink : 'transparent',
                  },
                ]}
                accessibilityRole="radio"
                accessibilityLabel={`${b} body type`}
                accessibilityState={{ selected: active }}
                haptic="selection"
              >
                <Text variant="eyebrowS" color={active ? 'inkInverse' : 'ink'}>
                  {b}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <ChipRow
          label="TOP"
          options={TOPS}
          selected={sizes.top}
          onSelect={(v) => setSize('top', v)}
        />
        <ChipRow
          label="BOTTOM (WAIST IN)"
          options={BOTTOMS}
          selected={sizes.bottom}
          onSelect={(v) => setSize('bottom', v)}
        />
        <ChipRow
          label="SHOE (UK)"
          options={SHOES}
          selected={sizes.shoe}
          onSelect={(v) => setSize('shoe', v)}
        />
      </ScrollView>
    </View>
  );
};
