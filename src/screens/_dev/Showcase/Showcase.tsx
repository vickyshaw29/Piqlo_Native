import React from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Avatar,
  Badge,
  Chip,
  Divider,
  Icon,
  PriceTag,
  Pressable,
  Screen,
  Skeleton,
  Swatch,
  Text,
} from '@/components/atoms';
import { useTheme } from '@/theme';

export const Showcase = () => {
  const theme = useTheme();

  return (
    <Screen scroll bg="canvas" padded>
      <Text variant="eyebrowM" color="inkMuted">
        PIQLO
      </Text>
      <Text variant="displayL" color="ink">
        Atoms showcase
      </Text>
      <Text variant="bodyM" color="inkMuted" style={styles.subtitle}>
        Every primitive rendering against current theme. Switch system appearance to verify dark
        mode mirrors.
      </Text>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Typography
      </Text>
      <View style={styles.stack}>
        <Text variant="displayXL">displayXL</Text>
        <Text variant="displayL">displayL</Text>
        <Text variant="displayM">displayM</Text>
        <Text variant="headingL">headingL</Text>
        <Text variant="headingM">headingM</Text>
        <Text variant="headingS">headingS</Text>
        <Text variant="bodyL">bodyL — luxury menswear, considered.</Text>
        <Text variant="bodyM">bodyM — luxury menswear, considered.</Text>
        <Text variant="bodyS" color="inkMuted">
          bodyS — captions and helper copy.
        </Text>
        <Text variant="eyebrowL">eyebrowL designer</Text>
        <Text variant="eyebrowM">eyebrowM eyebrow</Text>
        <Text variant="eyebrowS">eyebrowS micro</Text>
        <Text variant="labelL">labelL primary cta</Text>
        <Text variant="labelM">labelM secondary</Text>
        <Text variant="labelS">labelS tag</Text>
        <Text variant="mono">mono ORD-19284-A</Text>
      </View>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Pressable + haptic
      </Text>
      <View style={styles.row}>
        <Pressable
          haptic="impactLight"
          style={[styles.pressDemo, { backgroundColor: theme.colors.ink }]}
          accessibilityLabel="Demo press primary"
        >
          <Text variant="labelL" color="inkInverse">
            ADD TO BAG
          </Text>
        </Pressable>
        <Pressable
          haptic="selection"
          style={[
            styles.pressDemo,
            {
              backgroundColor: theme.colors.canvas,
              borderWidth: StyleSheet.hairlineWidth,
              borderColor: theme.colors.ink,
            },
          ]}
          accessibilityLabel="Demo press secondary"
        >
          <Text variant="labelL" color="ink">
            WISHLIST
          </Text>
        </Pressable>
      </View>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Icons (phosphor regular)
      </Text>
      <View style={styles.row}>
        <Icon name="ShoppingBag" />
        <Icon name="Heart" />
        <Icon name="Heart" weight="fill" color="sale" />
        <Icon name="MagnifyingGlass" />
        <Icon name="User" />
        <Icon name="CaretRight" weight="bold" />
        <Icon name="X" weight="bold" />
      </View>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Badges
      </Text>
      <View style={styles.row}>
        <Badge count={3} />
        <Badge count={12} />
        <Badge count={120} />
        <Badge dot color="sale" />
      </View>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Chips
      </Text>
      <View style={styles.row}>
        <Chip label="Sort by" leadingIcon="ArrowsDownUp" />
        <Chip label="Filters" leadingIcon="SlidersHorizontal" />
        <Chip label="Simone Rocha" onRemove={() => {}} />
        <Chip label="Selected" selected />
      </View>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Swatches
      </Text>
      <View style={styles.row}>
        <Swatch color={theme.palette.black} selected />
        <Swatch color="#F5E6D3" />
        <Swatch color="#1F3A8A" />
        <Swatch color="#7A0A0A" disabled />
      </View>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Price tags
      </Text>
      <View style={styles.stack}>
        <PriceTag amount={2495} />
        <PriceTag amount={1895} original={2495} />
        <PriceTag amount={48999} size="lg" />
      </View>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Avatars
      </Text>
      <View style={styles.row}>
        <Avatar name="Vicky Prasad" />
        <Avatar name="Aimé Leon Dore" size={48} ring />
        <Avatar size={56} />
      </View>

      <Divider marginY="6" />
      <Text variant="eyebrowM" color="inkMuted">
        Skeletons
      </Text>
      <View style={styles.stack}>
        <Skeleton height={180} radius="none" />
        <Skeleton width="60%" height={14} />
        <Skeleton width="40%" height={12} />
      </View>

      <View style={{ height: theme.spacing['12'] }} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  subtitle: {
    marginTop: 8,
  },
  stack: {
    gap: 8,
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  pressDemo: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    minWidth: 160,
    alignItems: 'center',
  },
});
