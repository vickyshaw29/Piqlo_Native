import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Screen, Text } from '@/components/atoms';
import { useProfileStore } from '@/store';
import { useTheme } from '@/theme';
import type { HomeStackParamList } from '@/types/navigation';

import { sizeGuideSheet } from './SizeGuide.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'SizeGuide'>;
type Mode = 'body' | 'garment';

const BODY_ROWS: { size: string; chest: string; waist: string; hip: string; length: string }[] = [
  { size: 'S', chest: '94', waist: '78', hip: '96', length: '70' },
  { size: 'M', chest: '100', waist: '84', hip: '102', length: '72' },
  { size: 'L', chest: '106', waist: '90', hip: '108', length: '74' },
  { size: 'XL', chest: '112', waist: '96', hip: '114', length: '76' },
];

const GARMENT_ROWS: { size: string; chest: string; waist: string; hip: string; length: string }[] = [
  { size: 'S', chest: '102', waist: '88', hip: '104', length: '72' },
  { size: 'M', chest: '108', waist: '94', hip: '110', length: '74' },
  { size: 'L', chest: '114', waist: '100', hip: '116', length: '76' },
  { size: 'XL', chest: '120', waist: '106', hip: '122', length: '78' },
];

export const SizeGuide = ({ navigation }: Props) => {
  const theme = useTheme();
  const recommended = useProfileStore((s) => s.sizes.top) ?? 'M';
  const [mode, setMode] = useState<Mode>('body');
  const rows = mode === 'body' ? BODY_ROWS : GARMENT_ROWS;

  return (
    <Screen padded={false} bg="canvas">
      <View style={[sizeGuideSheet.grabber, { backgroundColor: theme.colors.inkFaint }]} />
      <View style={sizeGuideSheet.topBar}>
        <Text variant="eyebrowM" color="ink">
          SIZE GUIDE
        </Text>
        <Pressable
          onPress={() => navigation.goBack()}
          accessibilityRole="button"
          accessibilityLabel="Close size guide"
          haptic="selection"
          hitSlop={theme.hitSlop}
        >
          <Text variant="bodyL" color="ink">
            ×
          </Text>
        </Pressable>
      </View>
      <View style={[sizeGuideSheet.segmented, { borderColor: theme.colors.ink }]}>
        {(['body', 'garment'] as Mode[]).map((m) => {
          const active = mode === m;
          return (
            <Pressable
              key={m}
              onPress={() => setMode(m)}
              style={[
                sizeGuideSheet.segmentItem,
                { backgroundColor: active ? theme.colors.ink : 'transparent' },
              ]}
              accessibilityRole="tab"
              accessibilityLabel={m === 'body' ? 'Body measurements' : 'Garment measurements'}
              accessibilityState={{ selected: active }}
              haptic="selection"
            >
              <Text variant="eyebrowS" color={active ? 'inkInverse' : 'ink'}>
                {m === 'body' ? 'BODY' : 'GARMENT'}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text variant="eyebrowS" color="inkMuted" style={sizeGuideSheet.measurementsLabel}>
        MEASUREMENTS · CM
      </Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[sizeGuideSheet.tableHeaderRow, { borderTopColor: theme.colors.ink, borderBottomColor: theme.colors.line }]}>
          <View style={sizeGuideSheet.cellSize}>
            <Text variant="eyebrowS" color="inkMuted">SIZE</Text>
          </View>
          <View style={sizeGuideSheet.cell}>
            <Text variant="eyebrowS" color="inkMuted">CHEST</Text>
          </View>
          <View style={sizeGuideSheet.cell}>
            <Text variant="eyebrowS" color="inkMuted">WAIST</Text>
          </View>
          <View style={sizeGuideSheet.cell}>
            <Text variant="eyebrowS" color="inkMuted">HIP</Text>
          </View>
          <View style={sizeGuideSheet.cell}>
            <Text variant="eyebrowS" color="inkMuted">LENGTH</Text>
          </View>
        </View>
        {rows.map((r) => {
          const isRecommended = r.size === recommended.toUpperCase();
          return (
            <View
              key={r.size}
              style={[
                sizeGuideSheet.row,
                {
                  borderBottomColor: theme.colors.line,
                  backgroundColor: isRecommended ? theme.colors.accentSoft : 'transparent',
                },
              ]}
            >
              <View style={sizeGuideSheet.cellSize}>
                <Text variant="bodyM" color="ink">{r.size}</Text>
              </View>
              <View style={sizeGuideSheet.cell}>
                <Text variant="bodyM" color="ink">{r.chest}</Text>
              </View>
              <View style={sizeGuideSheet.cell}>
                <Text variant="bodyM" color="ink">{r.waist}</Text>
              </View>
              <View style={sizeGuideSheet.cell}>
                <Text variant="bodyM" color="ink">{r.hip}</Text>
              </View>
              <View style={sizeGuideSheet.cell}>
                <Text variant="bodyM" color="ink">{r.length}</Text>
              </View>
            </View>
          );
        })}
        <Text variant="bodyS" color="inkMuted" style={sizeGuideSheet.recommendation}>
          {`Recommended: ${recommended.toUpperCase()} based on your size profile (chest 99, waist 82).`}
        </Text>
      </ScrollView>
    </Screen>
  );
};
