import React, { useMemo } from 'react';
import { View } from 'react-native';

import { Pressable, Swatch, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildFilterSheetStyles } from './FilterSheet.styles';

export interface ChipOption {
  id: string;
  label: string;
}

export interface SwatchOption {
  id: string;
  name: string;
  hex: string;
}

interface ChipGroupProps {
  options: ChipOption[];
  selectedIds: string[];
  uppercase: boolean;
  onToggle: (id: string) => void;
}

export const ChipGroup = ({
  options,
  selectedIds,
  uppercase,
  onToggle,
}: ChipGroupProps) => {
  const theme = useTheme();
  const styles = useMemo(() => buildFilterSheetStyles(theme), [theme]);

  return (
    <View style={styles.chipRow}>
      {options.map((opt) => {
        const selected = selectedIds.includes(opt.id);
        const chipStyle = selected ? styles.chipSelected : styles.chipUnselected;
        const labelColor = selected ? 'inkInverse' : 'ink';
        return (
          <Pressable
            key={opt.id}
            onPress={() => onToggle(opt.id)}
            style={[styles.chipBase, chipStyle]}
            accessibilityRole="button"
            accessibilityLabel={opt.label}
            accessibilityState={{ selected }}
            haptic="impactLight"
            pressedScale={theme.motion.scale.press}
          >
            <Text
              variant={uppercase ? 'eyebrowS' : 'chipLabel'}
              color={labelColor}
            >
              {opt.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

interface SwatchGroupProps {
  options: SwatchOption[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

export const SwatchGroup = ({
  options,
  selectedIds,
  onToggle,
}: SwatchGroupProps) => {
  const theme = useTheme();
  const styles = useMemo(() => buildFilterSheetStyles(theme), [theme]);
  const swatchSize = theme.spacing['8'];

  return (
    <View style={styles.swatchRow}>
      {options.map((c) => (
        <Swatch
          key={c.id}
          color={c.hex}
          selected={selectedIds.includes(c.id)}
          size={swatchSize}
          onPress={() => onToggle(c.id)}
          accessibilityLabel={c.name}
        />
      ))}
    </View>
  );
};

interface SortListProps {
  options: ChipOption[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export const SortList = ({ options, selectedId, onSelect }: SortListProps) => {
  const theme = useTheme();
  const styles = useMemo(() => buildFilterSheetStyles(theme), [theme]);

  return (
    <View>
      {options.map((opt) => {
        const selected = opt.id === selectedId;
        const boxStyle = selected
          ? styles.sortBoxSelected
          : styles.sortBoxUnselected;
        return (
          <Pressable
            key={opt.id}
            onPress={() => onSelect(opt.id)}
            style={styles.sortRow}
            accessibilityRole="button"
            accessibilityLabel={opt.label}
            accessibilityState={{ selected }}
            haptic="impactLight"
            pressedScale={theme.motion.scale.press}
          >
            <Text variant="bodyM" color="ink">
              {opt.label}
            </Text>
            <View style={[styles.sortBox, boxStyle]} />
          </Pressable>
        );
      })}
    </View>
  );
};
