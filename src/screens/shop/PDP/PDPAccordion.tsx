import React from 'react';
import { View } from 'react-native';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import { pdpSheet } from './PDP.styles';

export interface PDPAccordionEntry {
  key: string;
  label: string;
  body: string;
}

interface PDPAccordionProps {
  entries: PDPAccordionEntry[];
  openKey: string | null;
  onToggle: (key: string) => void;
}

export const PDPAccordion = ({ entries, openKey, onToggle }: PDPAccordionProps) => {
  const theme = useTheme();

  return (
    <View style={pdpSheet.accordionWrap}>
      {entries.map((acc) => {
        const open = openKey === acc.key;
        return (
          <View key={acc.key}>
            <Pressable
              onPress={() => onToggle(acc.key)}
              style={[pdpSheet.accordionHeader, { borderTopColor: theme.colors.line }]}
              accessibilityRole="button"
              accessibilityLabel={`${acc.label} ${open ? 'collapse' : 'expand'}`}
              haptic="selection"
            >
              <Text variant="eyebrowM" color="ink">
                {acc.label}
              </Text>
              <Icon name={open ? 'Minus' : 'Plus'} size="sm" color="ink" weight="regular" />
            </Pressable>
            {open ? (
              <View style={pdpSheet.accordionBody}>
                <Text variant="bodyM" color="inkMuted">
                  {acc.body}
                </Text>
              </View>
            ) : null}
          </View>
        );
      })}
    </View>
  );
};
