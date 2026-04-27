import React, { useState } from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Icon, Pressable, Text } from '@/components/atoms';
import { AddressCard } from '@/components/organisms';
import { mockAddresses } from '@/mock';
import { useTheme } from '@/theme';
import type { BagStackParamList } from '@/types/navigation';

import { addressPickerSheet } from './AddressPicker.styles';

type Props = NativeStackScreenProps<BagStackParamList, 'AddressPicker'>;

export const AddressPicker = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const initial = mockAddresses.find((a) => a.isDefault)?.id ?? mockAddresses[0]?.id;
  const [selected, setSelected] = useState<string | undefined>(initial);

  return (
    <View style={[addressPickerSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={[addressPickerSheet.grabber, { backgroundColor: theme.colors.line }]} />
      <View style={addressPickerSheet.headerRow}>
        <Text variant="eyebrowM" color="ink">
          SELECT ADDRESS
        </Text>
        <Pressable
          onPress={() => navigation.goBack()}
          hitSlop={theme.hitSlop}
          accessibilityRole="button"
          accessibilityLabel="Close address picker"
          haptic="selection"
        >
          <Text variant="bodyL" color="ink">
            ×
          </Text>
        </Pressable>
      </View>
      <ScrollView
        contentContainerStyle={addressPickerSheet.body}
        showsVerticalScrollIndicator={false}
      >
        {mockAddresses.map((address) => (
          <View key={address.id} style={addressPickerSheet.cardWrap}>
            <AddressCard
              address={address}
              selected={selected === address.id}
              onSelect={() => setSelected(address.id)}
              onEdit={() => navigation.navigate('AddressEdit', { addressId: address.id })}
            />
          </View>
        ))}
        <Pressable
          onPress={() => navigation.navigate('AddressEdit', {})}
          style={[addressPickerSheet.addRow, { borderTopColor: theme.colors.line }]}
          accessibilityRole="button"
          accessibilityLabel="Add new address"
          haptic="selection"
        >
          <Icon name="Plus" size="sm" color="ink" weight="regular" />
          <Text variant="eyebrowM" color="ink">
            ADD NEW ADDRESS
          </Text>
        </Pressable>
      </ScrollView>
      <View
        style={[
          addressPickerSheet.ctaBar,
          {
            paddingBottom: insets.bottom + 12,
            backgroundColor: theme.colors.canvas,
            borderTopColor: theme.colors.line,
          },
        ]}
      >
        <Pressable
          onPress={() => (selected ? navigation.goBack() : undefined)}
          accessibilityRole="button"
          accessibilityLabel="Use this address"
          haptic="selection"
          disabled={!selected}
          style={[
            addressPickerSheet.useBar,
            { backgroundColor: theme.colors.ink },
          ]}
        >
          <Text variant="eyebrowL" color="inkInverse">
            USE THIS ADDRESS
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
