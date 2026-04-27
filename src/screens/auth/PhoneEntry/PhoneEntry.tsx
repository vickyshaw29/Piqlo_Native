import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

import { phoneSheet } from './PhoneEntry.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'PhoneEntry'>;

const isValidIndianPhone = (digits: string): boolean =>
  /^[6-9]\d{9}$/.test(digits);

const formatPhone = (digits: string): string => {
  const five = digits.slice(0, 5);
  const rest = digits.slice(5);
  return rest ? `${five} ${rest}` : five;
};

export const PhoneEntry = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState('');
  const [focused, setFocused] = useState(false);
  const valid = isValidIndianPhone(phone);

  const onSubmit = () => {
    navigation.navigate('OTPVerify', { phone: `+91${phone}` });
  };

  return (
    <KeyboardAvoidingView
      style={[phoneSheet.flex, { backgroundColor: theme.colors.canvas }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={[phoneSheet.flex, { paddingTop: insets.top }]}>
        <View style={phoneSheet.topNav}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text variant="eyebrowM" color="ink">
              BACK
            </Text>
          </Pressable>
        </View>
        <View style={phoneSheet.body}>
          <Text variant="eyebrowM" color="inkMuted" style={phoneSheet.eyebrow}>
            SIGN IN OR CREATE ACCOUNT
          </Text>
          <Text variant="displayM" color="ink" style={phoneSheet.title}>
            What's your number?
          </Text>
          <Text variant="bodyM" color="inkMuted" style={phoneSheet.subtitle}>
            We'll send you a one-time code.
          </Text>
          <View
            style={[
              phoneSheet.fieldRow,
              {
                borderBottomColor: focused
                  ? theme.colors.lineStrong
                  : theme.colors.line,
              },
            ]}
          >
            <Text
              variant="headingM"
              color="ink"
              style={phoneSheet.prefix}
            >
              +91
            </Text>
            <TextInput
              value={formatPhone(phone)}
              onChangeText={(t) => setPhone(t.replace(/\D/g, '').slice(0, 10))}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              keyboardType="phone-pad"
              maxLength={11}
              autoFocus
              placeholder="98765 43210"
              placeholderTextColor={theme.colors.inkFaint}
              cursorColor={theme.colors.ink}
              selectionColor={theme.colors.ink}
              style={[phoneSheet.input, { color: theme.colors.ink }]}
            />
          </View>
          {phone.length === 10 && !valid ? (
            <View style={phoneSheet.errorRow}>
              <Text variant="bodyS" color="error">
                Enter a valid Indian mobile number.
              </Text>
            </View>
          ) : null}
          <View style={phoneSheet.legal}>
            <Text variant="bodyS" color="inkFaint">
              By continuing you agree to our Terms and Privacy Policy.
            </Text>
          </View>
        </View>
        <View
          style={[
            phoneSheet.bottomBlock,
            { paddingBottom: insets.bottom + 12 },
          ]}
        >
          <Button
            label="Send code"
            variant="primary"
            size="md"
            disabled={!valid}
            onPress={onSubmit}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};
