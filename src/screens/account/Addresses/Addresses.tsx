import React from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Screen, Text } from '@/components/atoms';
import { AddressCard, Header, StickyCTA } from '@/components/organisms';
import { mockAddresses } from '@/mock';
import type { AccountStackParamList } from '@/types/navigation';

import { addressesSheet } from './Addresses.styles';

type Props = NativeStackScreenProps<AccountStackParamList, 'Addresses'>;

export const Addresses = ({ navigation }: Props) => (
  <Screen padded={false} bg="canvas">
    <Header
      variant="text"
      onBack={() => navigation.goBack()}
      backLabel="BACK"
      rightLabel="ADD"
      onRight={() => navigation.navigate('AddressEdit', {})}
    />
    <ScrollView contentContainerStyle={addressesSheet.list}>
      <View style={addressesSheet.hero}>
        <Text variant="eyebrowS" color="inkMuted">
          ACCOUNT · ADDRESSES
        </Text>
        <Text variant="editorial" color="ink" style={addressesSheet.heroTitle}>
          Your addresses.
        </Text>
      </View>
      {mockAddresses.map((a) => (
        <View key={a.id}>
          <AddressCard
            address={a}
            onEdit={() => navigation.navigate('AddressEdit', { addressId: a.id })}
            onRemove={() => undefined}
            onSetDefault={() => undefined}
          />
        </View>
      ))}
    </ScrollView>
    <StickyCTA primaryLabel="ADD NEW ADDRESS" onPrimary={() => navigation.navigate('AddressEdit', {})} />
  </Screen>
);
