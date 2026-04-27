import React, { useState } from 'react';
import { View } from 'react-native';

import { Chip, Text } from '@/components/atoms';
import { Input } from '@/components/molecules';
import { StickyCTA } from '@/components/organisms';
import { FormScreenTemplate } from '@/components/templates';

import { profileSheet } from './ProfileSetup.styles';

interface Props {
  navigation?: { navigate: (route: string) => void; goBack: () => void };
}

const GENDERS = ['Male', 'Female', 'Other', 'Prefer not to say'];

export const ProfileSetup = (_: Props) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<string | undefined>();
  const valid = name.trim().length > 1;

  return (
    <FormScreenTemplate
      header={{ variant: 'icon' }}
      footer={
        <StickyCTA
          primaryLabel="Finish setup"
          onPrimary={() => undefined}
          primaryDisabled={!valid}
        />
      }
    >
      <View>
        <View style={profileSheet.hero}>
          <Text variant="eyebrowM" color="inkMuted">
            ALMOST THERE
          </Text>
          <Text variant="displayM">TELL US ABOUT YOU</Text>
          <Text variant="bodyM" color="inkMuted" style={profileSheet.subtitle}>
            We tailor recommendations based on your preferences. You can change these any time.
          </Text>
        </View>

        <View style={profileSheet.fieldStack}>
          <Input
            label="FULL NAME"
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            autoCapitalize="words"
            autoFocus
          />
          <Input
            label="EMAIL (OPTIONAL)"
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
          <View>
            <Text variant="eyebrowM" color="inkMuted">
              GENDER (OPTIONAL)
            </Text>
            <View style={profileSheet.genderRow}>
              {GENDERS.map((g) => (
                <Chip key={g} label={g} selected={gender === g} onPress={() => setGender(g)} size="sm" />
              ))}
            </View>
          </View>
        </View>
      </View>
    </FormScreenTemplate>
  );
};
