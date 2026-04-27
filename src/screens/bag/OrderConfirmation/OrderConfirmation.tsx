import React from 'react';
import { StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CommonActions } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { SuccessCheck } from '@/screens/onboarding/OnboardingComplete/SuccessCheck';
import { useTheme } from '@/theme';
import type { BagStackParamList } from '@/types/navigation';

import { confirmSheet } from './OrderConfirmation.styles';

type Props = NativeStackScreenProps<BagStackParamList, 'OrderConfirmation'>;

export const OrderConfirmation = ({ navigation, route }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const orderId = route.params.orderId;

  const goHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Main' as never }],
      }),
    );
  };

  return (
    <View
      style={[confirmSheet.flex, { backgroundColor: theme.colors.canvas }]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={[confirmSheet.body, { paddingTop: insets.top + 80 }]}>
        <View style={confirmSheet.checkWrap}>
          <SuccessCheck size={96} color={theme.colors.success} />
        </View>
        <Text variant="eyebrowL" color="success" style={confirmSheet.eyebrow}>
          ORDER PLACED
        </Text>
        <Text variant="editorial" color="ink" style={confirmSheet.title}>
          Thank you, Vicky.
        </Text>
        <Text variant="bodyM" color="ink" style={confirmSheet.body2}>
          A confirmation has been sent to prasadvicky231@gmail.com.
        </Text>
        <Text variant="bodyM" color="ink" style={confirmSheet.body2}>
          Expected delivery: Sat, 02 May.
        </Text>
        <Text variant="eyebrowS" color="inkMuted" style={confirmSheet.body2}>
          {`ORDER · ${orderId.toUpperCase()}`}
        </Text>
      </View>
      <View
        style={[
          confirmSheet.ctaBlock,
          { paddingBottom: insets.bottom + 12 },
        ]}
      >
        <Button
          label="View order details"
          variant="primary"
          size="md"
          onPress={() => undefined}
        />
        <Pressable
          onPress={goHome}
          style={confirmSheet.tertiary}
          accessibilityRole="link"
          accessibilityLabel="Continue shopping"
          haptic="selection"
        >
          <Text variant="linkS" color="inkMuted" underline>
            Continue shopping
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
