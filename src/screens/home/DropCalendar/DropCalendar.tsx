import React, { useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { useCartStore } from '@/store';
import { mockDrops } from '@/mock';
import { useTheme } from '@/theme';
import type { Drop } from '@/types/domain';
import type { HomeStackParamList } from '@/types/navigation';

import { dropCalendarSheet } from './DropCalendar.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'DropCalendar'>;

const formatScheduledLabel = (drop: Drop): string => {
  const date = new Date(drop.scheduledAt);
  const day = date
    .toLocaleDateString('en-IN', { weekday: 'short' })
    .toUpperCase();
  const dayNum = date.getDate().toString().padStart(2, '0');
  const month = date
    .toLocaleDateString('en-IN', { month: 'short' })
    .toUpperCase();
  const time = `${date.getHours().toString().padStart(2, '0')}:${date
    .getMinutes()
    .toString()
    .padStart(2, '0')}`;
  return `${day} ${dayNum} ${month} · ${time}`;
};

interface DropRowProps {
  drop: Drop;
  notified: boolean;
  onPress: () => void;
  onNotify: () => void;
}

const DropRow = ({ drop, notified, onPress, onNotify }: DropRowProps) => {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={dropCalendarSheet.dropRow}
      accessibilityRole="button"
      accessibilityLabel={`${drop.number}: ${drop.title}`}
      haptic="selection"
      pressedScale={theme.motion.scale.pressTight}
    >
      <View
        style={[
          dropCalendarSheet.thumb,
          { backgroundColor: theme.colors.placeholderBg },
        ]}
      >
        <FastImage
          source={{ uri: drop.imageUri }}
          style={dropCalendarSheet.thumbImage}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>
      <View style={dropCalendarSheet.rowMeta}>
        <Text
          variant="eyebrowS"
          color="inkMuted"
          style={dropCalendarSheet.rowEyebrow}
        >
          {drop.number}
        </Text>
        <Text
          variant="editorialM"
          color="ink"
          style={dropCalendarSheet.rowTitle}
        >
          {drop.title}
        </Text>
        <Text
          variant="bodyS"
          color="inkMuted"
          style={dropCalendarSheet.rowSubtitle}
        >
          {formatScheduledLabel(drop)}
        </Text>
        {drop.isLive ? (
          <View style={dropCalendarSheet.livePill}>
            <View
              style={[
                dropCalendarSheet.liveDot,
                { backgroundColor: theme.colors.sale },
              ]}
            />
            <Text variant="eyebrowS" color="sale">
              LIVE NOW
            </Text>
          </View>
        ) : (
          <Pressable
            onPress={onNotify}
            style={[
              dropCalendarSheet.notifyHit,
              {
                borderColor: notified
                  ? theme.colors.ink
                  : theme.colors.line,
                backgroundColor: notified
                  ? theme.colors.ink
                  : 'transparent',
              },
            ]}
            accessibilityRole="button"
            accessibilityLabel={
              notified ? 'Notification on' : 'Notify me when this drop opens'
            }
            haptic="selection"
            pressedScale={theme.motion.scale.pressTight}
          >
            <Text
              variant="labelS"
              color={notified ? 'inkInverse' : 'ink'}
            >
              {notified ? 'NOTIFYING' : 'NOTIFY ME'}
            </Text>
          </Pressable>
        )}
      </View>
    </Pressable>
  );
};

export const DropCalendar = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const itemCount = useCartStore((s) => s.itemCount());
  const [notifiedIds, setNotifiedIds] = useState<Set<string>>(new Set());

  const toggleNotify = (id: string) => {
    setNotifiedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <View
      style={[dropCalendarSheet.flex, { backgroundColor: theme.colors.canvas }]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View
          style={[
            dropCalendarSheet.topNav,
            { borderBottomColor: theme.colors.line },
          ]}
        >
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
      <ScrollView
        style={dropCalendarSheet.flex}
        contentContainerStyle={dropCalendarSheet.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={dropCalendarSheet.hero}>
          <Text
            variant="eyebrowS"
            color="inkMuted"
            style={dropCalendarSheet.eyebrow}
          >
            SCHEDULE
          </Text>
          <Text variant="editorialM" color="ink">
            Drop calendar.
          </Text>
          <Text
            variant="bodyS"
            color="inkMuted"
            style={dropCalendarSheet.body}
          >
            April — June 2026
          </Text>
        </View>
        <View
          style={[
            dropCalendarSheet.divider,
            { backgroundColor: theme.colors.line },
          ]}
        />
        {mockDrops.map((drop) => (
          <DropRow
            key={drop.id}
            drop={drop}
            notified={notifiedIds.has(drop.id)}
            onPress={() => navigation.navigate('DropDetail', { dropId: drop.id })}
            onNotify={() => toggleNotify(drop.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
};
