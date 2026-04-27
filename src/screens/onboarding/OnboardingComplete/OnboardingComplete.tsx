import React from 'react';
import { StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CommonActions } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { OnboardingStackParamList } from '@/types/navigation';

import { completeSheet } from './OnboardingComplete.styles';
import { SuccessCheck } from './SuccessCheck';

type Props = NativeStackScreenProps<
  OnboardingStackParamList,
  'OnboardingComplete'
>;

export const OnboardingComplete = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const enter = () => {
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: 'Main' as never }] }),
    );
  };

  return (
    <View style={[completeSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={[completeSheet.body, { paddingTop: insets.top }]}>
        <View style={completeSheet.checkWrap}>
          <SuccessCheck size={96} color={theme.colors.success} />
        </View>
        <Text variant="displayL" color="ink" style={completeSheet.title}>
          You are in.
        </Text>
        <Text
          variant="bodyM"
          color="inkMuted"
          style={completeSheet.subtitle}
        >
          Welcome to Piqlo.
        </Text>
      </View>
      <View
        style={[
          completeSheet.bottomBlock,
          { paddingBottom: insets.bottom + 12 },
        ]}
      >
        <Button label="Enter Piqlo" variant="primary" size="md" onPress={enter} />
      </View>
    </View>
  );
};
