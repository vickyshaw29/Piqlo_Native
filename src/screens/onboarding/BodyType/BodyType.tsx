import React, { useState } from 'react';
import { StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button, OnboardingStepper } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { OnboardingStackParamList } from '@/types/navigation';

import { BodyTypeFigure, type BodyShape } from './BodyTypeFigure';
import { bodyTypeSheet } from './BodyType.styles';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'BodyType'>;

type Mode = 'basic' | 'advanced';

interface Option {
  shape: BodyShape;
  label: string;
}

const BASIC_OPTIONS: Option[] = [
  { shape: 'flat', label: 'FLAT' },
  { shape: 'average', label: 'AVERAGE' },
  { shape: 'round', label: 'ROUND' },
];

const ADVANCED_OPTIONS: Option[] = [
  { shape: 'narrow', label: 'NARROW' },
  { shape: 'average', label: 'AVERAGE' },
  { shape: 'broad', label: 'BROAD' },
];

export const BodyType = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>('basic');
  const [selected, setSelected] = useState<BodyShape | null>(null);
  const options = mode === 'basic' ? BASIC_OPTIONS : ADVANCED_OPTIONS;

  const onSkip = () => navigation.navigate('Sizes');

  return (
    <View
      style={[bodyTypeSheet.flex, { backgroundColor: theme.colors.canvas }]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <OnboardingStepper step={2} onSkip={onSkip} />
      </View>
      <View style={bodyTypeSheet.body}>
        <Text variant="displayM" color="ink" style={bodyTypeSheet.title}>
          Find your size.
        </Text>
        <Text variant="bodyM" color="inkMuted" style={bodyTypeSheet.subtitle}>
          This shapes the size we recommend on every product.
        </Text>
        <View
          style={[
            bodyTypeSheet.segRow,
            { borderBottomColor: theme.colors.line },
          ]}
        >
          {(['basic', 'advanced'] as Mode[]).map((m) => (
            <Pressable
              key={m}
              onPress={() => {
                setMode(m);
                setSelected(null);
              }}
              hitSlop={theme.hitSlop}
              accessibilityRole="tab"
              accessibilityLabel={`${m} mode`}
              haptic="selection"
              style={bodyTypeSheet.segItem}
            >
              <Text
                variant="eyebrowM"
                color={mode === m ? 'ink' : 'inkFaint'}
              >
                {m.toUpperCase()}
              </Text>
              {mode === m ? (
                <View
                  style={[
                    bodyTypeSheet.segUnderline,
                    { backgroundColor: theme.colors.ink },
                  ]}
                />
              ) : null}
            </Pressable>
          ))}
        </View>
        <View style={bodyTypeSheet.optionsRow}>
          {options.map((opt) => {
            const isSelected = selected === opt.shape;
            return (
              <Pressable
                key={opt.shape}
                onPress={() => setSelected(opt.shape)}
                style={[
                  bodyTypeSheet.option,
                  {
                    backgroundColor: theme.colors.placeholderBg,
                    borderColor: isSelected
                      ? theme.colors.ink
                      : 'transparent',
                  },
                ]}
                accessibilityRole="radio"
                accessibilityLabel={opt.label}
                accessibilityState={{ selected: isSelected }}
                haptic="selection"
                pressedScale={theme.motion.scale.pressTight}
              >
                <View style={bodyTypeSheet.optionFigure}>
                  <BodyTypeFigure
                    shape={opt.shape}
                    size={88}
                    color={theme.colors.placeholderFigure}
                  />
                </View>
                <Text
                  variant="eyebrowS"
                  color={isSelected ? 'ink' : 'inkMuted'}
                  style={bodyTypeSheet.optionLabel}
                >
                  {opt.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
      <View
        style={[
          bodyTypeSheet.bottomBlock,
          { paddingBottom: insets.bottom + 12 },
        ]}
      >
        <Button
          label="Save and continue"
          variant="primary"
          size="md"
          disabled={!selected}
          onPress={() => navigation.navigate('Sizes')}
        />
      </View>
    </View>
  );
};
