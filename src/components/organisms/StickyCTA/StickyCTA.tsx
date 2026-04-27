import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useTheme } from '@/theme';

import { buildContainer, stickySheet } from './StickyCTA.styles';

export interface StickyCTAProps {
  primaryLabel: string;
  onPrimary: () => void;
  primaryDisabled?: boolean;
  primaryLoading?: boolean;
  secondaryLabel?: string;
  onSecondary?: () => void;
  leftLabel?: string;
  leftValue?: string;
  layout?: 'inline' | 'split';
}

export const StickyCTA = ({
  primaryLabel,
  onPrimary,
  primaryDisabled,
  primaryLoading,
  secondaryLabel,
  onSecondary,
  leftLabel,
  leftValue,
  layout = 'inline',
}: StickyCTAProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const container = buildContainer(theme);
  const safePad = { paddingBottom: theme.spacing['4'] + insets.bottom };

  if (secondaryLabel && onSecondary && layout === 'split') {
    return (
      <View style={[container, safePad]}>
        <View style={stickySheet.doubleCtaWrap}>
          <View style={stickySheet.ctaCol}>
            <Button label={secondaryLabel} variant="secondary" onPress={onSecondary} />
          </View>
          <View style={stickySheet.ctaCol}>
            <Button
              label={primaryLabel}
              onPress={onPrimary}
              loading={primaryLoading}
              disabled={primaryDisabled}
            />
          </View>
        </View>
      </View>
    );
  }

  if (leftValue) {
    return (
      <View style={[container, safePad]}>
        <View style={stickySheet.row}>
          <View>
            {leftLabel ? (
              <Text variant="eyebrowS" color="inkMuted">
                {leftLabel}
              </Text>
            ) : null}
            <Text variant="priceL" color="ink">
              {leftValue}
            </Text>
          </View>
          <View style={stickySheet.ctaWrap}>
            <Button
              label={primaryLabel}
              onPress={onPrimary}
              loading={primaryLoading}
              disabled={primaryDisabled}
            />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[container, safePad]}>
      <Button
        label={primaryLabel}
        onPress={onPrimary}
        loading={primaryLoading}
        disabled={primaryDisabled}
      />
    </View>
  );
};
