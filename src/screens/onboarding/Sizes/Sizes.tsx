import React, { useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button, OnboardingStepper } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { OnboardingStackParamList } from '@/types/navigation';

import { sizesSheet } from './Sizes.styles';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'Sizes'>;

const TOPS = ['XS', 'S', 'M', 'L', 'XL', 'XXL'] as const;
const BOTTOMS = ['28', '30', '32', '34', '36', '38'] as const;
const SHOES = ['6', '7', '8', '9', '10', '11', '12'] as const;

interface SizeGroupProps {
  label: string;
  options: readonly string[];
  selected: string | null;
  onSelect: (size: string) => void;
}

const SizeGroup = ({ label, options, selected, onSelect }: SizeGroupProps) => {
  const theme = useTheme();
  return (
    <View style={sizesSheet.group}>
      <Text variant="eyebrowM" color="inkMuted" style={sizesSheet.groupLabel}>
        {label}
      </Text>
      <View style={sizesSheet.chipRow}>
        {options.map((opt) => {
          const isSelected = selected === opt;
          return (
            <Pressable
              key={opt}
              onPress={() => onSelect(opt)}
              style={[
                sizesSheet.chip,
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

export const Sizes = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [top, setTop] = useState<string | null>(null);
  const [bottom, setBottom] = useState<string | null>(null);
  const [shoe, setShoe] = useState<string | null>(null);

  const onSkip = () => navigation.navigate('Notifications');

  return (
    <View style={[sizesSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <OnboardingStepper step={3} onSkip={onSkip} />
      </View>
      <ScrollView
        style={sizesSheet.flex}
        contentContainerStyle={sizesSheet.body}
        showsVerticalScrollIndicator={false}
      >
        <Text variant="displayM" color="ink" style={sizesSheet.title}>
          Your usual sizes.
        </Text>
        <Text variant="bodyM" color="inkMuted" style={sizesSheet.subtitle}>
          You can edit these any time.
        </Text>
        <SizeGroup
          label="TOP"
          options={TOPS}
          selected={top}
          onSelect={setTop}
        />
        <SizeGroup
          label="BOTTOM"
          options={BOTTOMS}
          selected={bottom}
          onSelect={setBottom}
        />
        <SizeGroup
          label="SHOE (UK)"
          options={SHOES}
          selected={shoe}
          onSelect={setShoe}
        />
      </ScrollView>
      <View
        style={[
          sizesSheet.bottomBlock,
          { paddingBottom: insets.bottom + 12 },
        ]}
      >
        <Button
          label="Continue"
          variant="primary"
          size="md"
          onPress={() => navigation.navigate('Notifications')}
        />
      </View>
    </View>
  );
};
