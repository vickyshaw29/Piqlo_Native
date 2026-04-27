import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { fashionImage } from '@/lib/imagery';
import { mockDrops } from '@/mock';
import { useTheme } from '@/theme';
import type { HomeStackParamList } from '@/types/navigation';

import { dropDetailSheet } from './DropDetail.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'DropDetail'>;

const pad = (n: number): string => n.toString().padStart(2, '0');

const formatRemaining = (ms: number): string => {
  if (ms <= 0) return '00 : 00 : 00';
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  if (days > 0) return `${pad(days)}D ${pad(hours)}H ${pad(minutes)}M`;
  return `${pad(hours)} : ${pad(minutes)}`;
};

export const DropDetail = ({ navigation, route }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const drop = mockDrops.find((d) => d.id === route.params.dropId);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const pieceImages = useMemo(
    () =>
      drop
        ? Array.from({ length: 3 }, (_, i) =>
            fashionImage('plpCard', `${drop.id}-piece-${i}`),
          )
        : [],
    [drop],
  );

  if (!drop) {
    return (
      <View style={[dropDetailSheet.flex, { backgroundColor: theme.colors.canvas }]}>
        <StatusBar barStyle="dark-content" />
      </View>
    );
  }

  const remainingMs = drop.endsAt - now;
  const ctaLabel = drop.isLive ? 'SHOP THE DROP' : 'NOTIFY ME';

  return (
    <View
      style={[dropDetailSheet.flex, { backgroundColor: theme.colors.canvas }]}
    >
      <StatusBar barStyle="light-content" />
      <ScrollView
        style={dropDetailSheet.flex}
        contentContainerStyle={dropDetailSheet.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={dropDetailSheet.heroWrap}>
          <FastImage
            source={{ uri: drop.imageUri }}
            style={dropDetailSheet.heroImage}
            resizeMode={FastImage.resizeMode.cover}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.45)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.55)']}
            locations={[0, 0.4, 1]}
            style={dropDetailSheet.heroImage}
            pointerEvents="none"
          />
          <View style={dropDetailSheet.heroOverlay}>
            <Text variant="eyebrowS" color="inkInverse">
              {`${drop.number}${drop.isLive ? ' · LIVE' : ''}`}
            </Text>
          </View>
        </View>
        <View style={dropDetailSheet.meta}>
          <View style={dropDetailSheet.metaRow}>
            {drop.isLive ? (
              <View
                style={[
                  dropDetailSheet.liveDot,
                  { backgroundColor: theme.colors.sale },
                ]}
              />
            ) : null}
            <Text variant="eyebrowS" color="inkMuted">
              {`${drop.pieceCount} PIECES · ${
                drop.isLive ? 'ENDS IN' : 'OPENS IN'
              } ${formatRemaining(remainingMs)}`}
            </Text>
          </View>
          <Text
            variant="editorial"
            color="ink"
            style={dropDetailSheet.title}
          >
            {drop.title}.
          </Text>
          <Text variant="bodyL" color="inkMuted" style={dropDetailSheet.body}>
            {drop.description}
          </Text>
        </View>
        <View style={dropDetailSheet.piecesEyebrow}>
          <Text variant="eyebrowS" color="inkMuted">
            THE PIECES
          </Text>
        </View>
        <View style={dropDetailSheet.piecesGrid}>
          {pieceImages.map((uri, idx) => (
            <View
              key={`${drop.id}-piece-${idx}`}
              style={[
                dropDetailSheet.pieceCell,
                { backgroundColor: theme.colors.placeholderBg },
              ]}
            >
              <FastImage
                source={{ uri }}
                style={dropDetailSheet.pieceImage}
                resizeMode={FastImage.resizeMode.cover}
              />
            </View>
          ))}
        </View>
      </ScrollView>
      <View style={[dropDetailSheet.topNav, { paddingTop: insets.top + 8 }]}>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={theme.hitSlop}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Text variant="eyebrowM" color="inkInverse">
            BACK
          </Text>
        </Pressable>
        <Text variant="eyebrowM" color="inkInverse">
          {drop.number}
        </Text>
      </View>
      <View
        style={[
          dropDetailSheet.ctaBar,
          {
            backgroundColor: theme.colors.canvas,
            borderTopColor: theme.colors.line,
            paddingBottom: insets.bottom + 12,
          },
        ]}
      >
        <Button
          label={ctaLabel}
          variant="primary"
          size="md"
          onPress={() => undefined}
        />
      </View>
    </View>
  );
};
