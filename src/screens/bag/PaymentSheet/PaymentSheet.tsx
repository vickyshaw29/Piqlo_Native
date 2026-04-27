import React, { useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';
import type { BagStackParamList } from '@/types/navigation';

import { paymentSheet } from './PaymentSheet.styles';

type Props = NativeStackScreenProps<BagStackParamList, 'PaymentSheet'>;

interface MethodEntry {
  id: string;
  label: string;
  subLabel: string;
  badge?: string;
}

const METHODS: MethodEntry[] = [
  { id: 'upi-hdfc', label: 'UPI', subLabel: 'vicky@okhdfc · GPay, PhonePe, Paytm' },
  { id: 'card-1234', label: 'CARDS', subLabel: 'HDFC Visa **** 4821' },
  { id: 'netbanking', label: 'NET BANKING', subLabel: 'HDFC, ICICI, Axis, SBI…' },
  { id: 'cod', label: 'CASH ON DELIVERY', subLabel: '₹50 handling · subject to availability' },
  { id: 'hypecoins', label: 'HYPECOINS', subLabel: '240 available · ₹240 off' },
];

export const PaymentSheet = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<string>('upi-hdfc');
  const selectedMethod = METHODS.find((m) => m.id === selected) ?? METHODS[0];

  const onConfirm = () => {
    navigation.replace('PaymentLoading');
  };

  return (
    <View style={[paymentSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={[paymentSheet.grabber, { backgroundColor: theme.colors.line }]} />
      <View style={paymentSheet.headerRow}>
        <Text variant="eyebrowM" color="ink">
          PAYMENT METHOD
        </Text>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={theme.hitSlop}
          accessibilityRole="button"
          accessibilityLabel="Close payment sheet"
          haptic="selection"
        >
          <Text variant="bodyL" color="ink">
            ×
          </Text>
        </Pressable>
      </View>
      <View style={paymentSheet.reassureRow}>
        <Icon name="Lock" size="xs" color="inkMuted" weight="regular" />
        <Text variant="bodyS" color="inkMuted">
          Secured end to end by Razorpay.
        </Text>
      </View>
      <ScrollView
        contentContainerStyle={paymentSheet.body}
        showsVerticalScrollIndicator={false}
      >
        {METHODS.map((method) => {
          const isSelected = selected === method.id;
          return (
            <Pressable
              key={method.id}
              onPress={() => setSelected(method.id)}
              style={[paymentSheet.methodRow, { borderBottomColor: theme.colors.line }]}
              accessibilityRole="radio"
              accessibilityLabel={`${method.label}, ${method.subLabel}`}
              accessibilityState={{ selected: isSelected }}
              haptic="selection"
            >
              <View style={paymentSheet.methodMeta}>
                <Text variant="eyebrowM" color="ink">
                  {method.label}
                </Text>
                <Text variant="bodyS" color="inkMuted" style={paymentSheet.methodSub}>
                  {method.badge ? `${method.subLabel} - ${method.badge}` : method.subLabel}
                </Text>
              </View>
              <View
                style={[
                  paymentSheet.selector,
                  { borderColor: isSelected ? theme.colors.ink : theme.colors.line },
                ]}
              >
                {isSelected ? (
                  <View style={[paymentSheet.selectorDot, { backgroundColor: theme.colors.ink }]} />
                ) : null}
              </View>
            </Pressable>
          );
        })}
        <Pressable
          onPress={() => undefined}
          style={paymentSheet.addRow}
          accessibilityRole="button"
          accessibilityLabel="Add new payment method"
          haptic="selection"
        >
          <Icon name="Plus" size="sm" color="ink" weight="regular" />
          <Text variant="eyebrowM" color="ink">
            ADD NEW METHOD
          </Text>
        </Pressable>
      </ScrollView>
      <View
        style={[
          paymentSheet.ctaBar,
          {
            paddingBottom: insets.bottom + 12,
            backgroundColor: theme.colors.canvas,
            borderTopColor: theme.colors.line,
          },
        ]}
      >
        <Pressable
          onPress={onConfirm}
          accessibilityRole="button"
          accessibilityLabel={`Continue with ${selectedMethod.label}`}
          haptic="selection"
          style={[paymentSheet.continueBar, { backgroundColor: theme.colors.ink }]}
        >
          <Text variant="eyebrowL" color="inkInverse">
            {`CONTINUE WITH ${selectedMethod.label}`}
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
