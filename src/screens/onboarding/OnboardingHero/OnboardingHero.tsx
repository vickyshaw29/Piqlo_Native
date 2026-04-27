import React from 'react';
import { StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CommonActions } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Text } from '@/components/atoms';
import { Button, OnboardingStepper } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { OnboardingStackParamList } from '@/types/navigation';

import { onboardingHeroSheet } from './OnboardingHero.styles';

type Props = NativeStackScreenProps<OnboardingStackParamList, 'OnboardingHero'>;

export const OnboardingHero = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const onSkip = () => {
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Main' as never }] }),
    );
  };

  return (
    <View
      style={[
        onboardingHeroSheet.flex,
        { backgroundColor: theme.colors.canvas },
      ]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <OnboardingStepper step={1} onSkip={onSkip} />
      </View>
      <View style={onboardingHeroSheet.body}>
        <Text variant="displayXL" color="ink" style={onboardingHeroSheet.title}>
          Tell us how{'\n'}you dress.
        </Text>
        <Text
          variant="bodyM"
          color="inkMuted"
          style={onboardingHeroSheet.subtitle}
        >
          Six taps. We will get out of your way after.
        </Text>
      </View>
      <View
        style={[
          onboardingHeroSheet.bottomBlock,
          { paddingBottom: insets.bottom + 12 },
        ]}
      >
        <Button
          label="Start"
          variant="primary"
          size="md"
          onPress={() => navigation.navigate('StyleDNA')}
        />
      </View>
    </View>
  );
};
