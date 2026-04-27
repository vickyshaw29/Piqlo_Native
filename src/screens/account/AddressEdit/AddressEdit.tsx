import React, { useState } from 'react';
import { View } from 'react-native';

import { Text } from '@/components/atoms';
import { Input } from '@/components/molecules';
import { FormScreenTemplate } from '@/components/templates';
import { mockAddresses } from '@/mock';

import { addressEditSheet } from './AddressEdit.styles';

interface Props {
  route: { params?: { addressId?: string } };
  navigation: { goBack: () => void };
}

export const AddressEdit = ({ route, navigation }: Props) => {
  const existing = mockAddresses.find((a) => a.id === route.params?.addressId);
  const isEdit = Boolean(existing);

  const [name, setName] = useState(existing?.name ?? '');
  const [phone, setPhone] = useState(existing?.phone ?? '');
  const [line1, setLine1] = useState(existing?.line1 ?? '');
  const [line2, setLine2] = useState(existing?.line2 ?? '');
  const [city, setCity] = useState(existing?.city ?? '');
  const [state, setState] = useState(existing?.state ?? '');
  const [pincode, setPincode] = useState(existing?.pincode ?? '');

  const valid =
    name.trim().length > 1 && phone.length >= 10 && line1.length > 4 && city && state && pincode.length === 6;

  return (
    <FormScreenTemplate
      header={{
        variant: 'text',
        onBack: () => navigation.goBack(),
        title: isEdit ? 'EDIT ADDRESS' : 'NEW ADDRESS',
        backLabel: 'CANCEL',
        rightLabel: 'SAVE',
        rightDisabled: !valid,
        onRight: () => (valid ? navigation.goBack() : undefined),
      }}
    >
      <View>
        <View style={addressEditSheet.hero}>
          <Text variant="eyebrowS" color="inkMuted">
            {isEdit ? `EDIT ADDRESS · ${existing?.isDefault ? 'HOME' : 'OTHER'}` : 'NEW ADDRESS'}
          </Text>
        </View>

        <View style={addressEditSheet.fieldStack}>
          <Input label="FULL NAME" value={name} onChangeText={setName} placeholder="Your name" autoCapitalize="words" />
          <Input
            label="MOBILE NUMBER"
            value={phone}
            onChangeText={(t) => setPhone(t.replace(/\D/g, '').slice(0, 10))}
            placeholder="98765 43210"
            keyboardType="phone-pad"
            maxLength={10}
          />
          <Input label="ADDRESS LINE 1" value={line1} onChangeText={setLine1} placeholder="House / flat / building" />
          <Input label="ADDRESS LINE 2 (OPTIONAL)" value={line2} onChangeText={setLine2} placeholder="Street, locality" />
          <View style={addressEditSheet.row}>
            <View style={addressEditSheet.flexCol}>
              <Input label="CITY" value={city} onChangeText={setCity} placeholder="City" />
            </View>
            <View style={addressEditSheet.flexCol}>
              <Input label="STATE" value={state} onChangeText={setState} placeholder="State" />
            </View>
          </View>
          <Input
            label="PINCODE"
            value={pincode}
            onChangeText={(t) => setPincode(t.replace(/\D/g, '').slice(0, 6))}
            placeholder="6-digit"
            keyboardType="number-pad"
            maxLength={6}
          />
        </View>
      </View>
    </FormScreenTemplate>
  );
};
