import React from 'react';
import { ScrollView, StatusBar, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Polygon, Line, Circle, Text as SvgText } from 'react-native-svg';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { AccountStackParamList } from '@/types/navigation';

type Props = NativeStackScreenProps<AccountStackParamList, 'StyleDNAEdit'>;

const VECTOR = {
  TAILORED: 0.82,
  MINIMAL: 0.74,
  ARCHIVE: 0.55,
  UTILITY: 0.42,
  STREET: 0.21,
};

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
  scroll: { paddingHorizontal: 20, paddingTop: 32, paddingBottom: 32 },
  hero: { marginBottom: 24 },
  heroTitle: { marginTop: 12, marginBottom: 16 },
  radarWrap: {
    alignItems: 'center',
    marginVertical: 16,
  },
  readAsBlock: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  readAsLabel: {
    marginBottom: 6,
  },
  bottomBlock: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
});

const RADAR_SIZE = 280;
const RADIUS = 100;
const CENTER = RADAR_SIZE / 2;

const polarToCartesian = (angle: number, distance: number): [number, number] => {
  const rad = (angle - 90) * (Math.PI / 180);
  return [CENTER + distance * Math.cos(rad), CENTER + distance * Math.sin(rad)];
};

export const StyleDNAEdit = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const axes = Object.keys(VECTOR) as (keyof typeof VECTOR)[];
  const axisCount = axes.length;
  const angleStep = 360 / axisCount;

  const dataPoints = axes.map((axis, i) => {
    const angle = i * angleStep;
    const distance = VECTOR[axis] * RADIUS;
    return polarToCartesian(angle, distance);
  });

  const labelPoints = axes.map((_, i) => {
    const angle = i * angleStep;
    return polarToCartesian(angle, RADIUS + 20);
  });

  const polygonPoints = dataPoints.map(([x, y]) => `${x},${y}`).join(' ');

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
          <Text variant="eyebrowL" color="ink">
            STYLE DNA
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
            ACCOUNT
          </Text>
          <Text variant="editorial" color="ink" style={styles.heroTitle}>
            Style DNA.
          </Text>
          <Text variant="bodyS" color="inkMuted">
            Updated 26 Apr · 6 questions · 2 min
          </Text>
        </View>
        <View style={styles.radarWrap}>
          <Svg width={RADAR_SIZE} height={RADAR_SIZE}>
            {[0.2, 0.4, 0.6, 0.8, 1].map((scale) => {
              const points = axes
                .map((_, i) => {
                  const [x, y] = polarToCartesian(i * angleStep, RADIUS * scale);
                  return `${x},${y}`;
                })
                .join(' ');
              return (
                <Polygon
                  key={scale}
                  points={points}
                  fill="none"
                  stroke={theme.colors.line}
                  strokeWidth={1}
                />
              );
            })}
            {axes.map((_, i) => {
              const [x, y] = polarToCartesian(i * angleStep, RADIUS);
              return (
                <Line
                  key={i}
                  x1={CENTER}
                  y1={CENTER}
                  x2={x}
                  y2={y}
                  stroke={theme.colors.line}
                  strokeWidth={1}
                />
              );
            })}
            <Polygon
              points={polygonPoints}
              fill={theme.colors.ink}
              fillOpacity={0.85}
              stroke={theme.colors.ink}
              strokeWidth={1}
            />
            {dataPoints.map(([x, y], i) => (
              <Circle
                key={`pt-${i}`}
                cx={x}
                cy={y}
                r={3}
                fill={theme.colors.ink}
              />
            ))}
            {labelPoints.map(([x, y], i) => (
              <SvgText
                key={`label-${i}`}
                x={x}
                y={y}
                fontSize={9}
                fill={theme.colors.ink}
                textAnchor="middle"
                letterSpacing={1.2}
              >
                {axes[i]}
              </SvgText>
            ))}
          </Svg>
        </View>
        <View style={styles.readAsBlock}>
          <Text variant="eyebrowS" color="inkMuted" style={styles.readAsLabel}>
            YOU READ AS
          </Text>
          <Text variant="editorialM" color="ink">
            The Quiet Tailor
          </Text>
        </View>
      </ScrollView>
      <View
        style={[styles.bottomBlock, { paddingBottom: insets.bottom + 12 }]}
      >
        <Button
          label="Retake the quiz"
          variant="secondary"
          size="md"
          onPress={() => undefined}
        />
      </View>
    </View>
  );
};
