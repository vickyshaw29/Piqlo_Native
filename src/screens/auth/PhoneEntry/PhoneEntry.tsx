import React, { useMemo, useState } from 'react';
import { StatusBar, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

import { buildPhoneEntryStyles } from './PhoneEntry.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'PhoneEntry'>;

const REQUIRED_DIGITS = 10;
const MAX_INPUT_LENGTH = 11;

const stripDigits = (s: string): string => s.replace(/\D/g, '');

const isValidIndianPhone = (digits: string): boolean =>
  /^[6-9]\d{9}$/.test(digits);

const formatPhone = (digits: string): string => {
  const five = digits.slice(0, 5);
  const rest = digits.slice(5);
  return rest ? `${five} ${rest}` : five;
};

export const PhoneEntry = ({ navigation }: Props) => {
  const theme = useTheme();
  const { top, bottom } = useSafeAreaInsets();
  const styles = useMemo(
    () => buildPhoneEntryStyles(theme, top, bottom),
    [theme, top, bottom],
  );

  const [phone, setPhone] = useState('');
  const [focused, setFocused] = useState(false);

  const digits = stripDigits(phone);
  const enoughDigits = digits.length >= REQUIRED_DIGITS;
  const valid = isValidIndianPhone(digits);
  const showFormatError = digits.length === REQUIRED_DIGITS && !valid;

  const fieldRowStyle = useMemo(
    () => [
      styles.fieldRow,
      focused ? styles.fieldRowFocused : styles.fieldRowBlurred,
    ],
    [styles.fieldRow, styles.fieldRowFocused, styles.fieldRowBlurred, focused],
  );

  const onSubmit = () => {
    navigation.navigate('OTPVerify', { phone: `+91${digits}` });
  };

  const openTerms = () => navigation.navigate('Terms' as never);
  const openPrivacy = () => navigation.navigate('PrivacyPolicy' as never);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={styles.content}>
        <View style={styles.topNav}>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            haptic="impactLight"
            pressedScale={theme.motion.scale.press}
          >
            <Text variant="eyebrowS" color="ink">
              BACK
            </Text>
          </Pressable>
        </View>
        <Text variant="eyebrowM" color="inkMuted" style={styles.eyebrow}>
          SIGN IN OR CREATE ACCOUNT
        </Text>
        <Text variant="editorialM" color="ink" style={styles.title}>
          What's your number?
        </Text>
        <Text variant="bodyM" color="inkMuted" style={styles.subtitle}>
          We'll send you a one-time code.
        </Text>
        <View style={fieldRowStyle}>
          <TextInput
            value="+91"
            editable={false}
            focusable={false}
            pointerEvents="none"
            style={styles.prefix}
            accessibilityLabel="India country code +91"
          />
          <TextInput
            value={formatPhone(digits)}
            onChangeText={(t) => setPhone(stripDigits(t).slice(0, REQUIRED_DIGITS))}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            keyboardType="phone-pad"
            maxLength={MAX_INPUT_LENGTH}
            autoFocus
            placeholder="98765 43210"
            placeholderTextColor={theme.colors.inkFaint}
            cursorColor={theme.colors.ink}
            selectionColor={theme.colors.ink}
            style={styles.input}
          />
        </View>
        {showFormatError ? (
          <View style={styles.errorRow}>
            <Text variant="bodyS" color="error">
              Enter a valid Indian mobile number.
            </Text>
          </View>
        ) : null}
        <View style={styles.legal}>
          <Text variant="bodyS" color="inkFaint">
            By continuing you agree to our{' '}
          </Text>
          <Pressable
            onPress={openTerms}
            hitSlop={theme.hitSlop}
            accessibilityRole="link"
            accessibilityLabel="Terms"
            haptic="impactLight"
            pressedScale={theme.motion.scale.press}
          >
            <Text variant="bodyS" color="ink" style={styles.legalLink}>
              Terms
            </Text>
          </Pressable>
          <Text variant="bodyS" color="inkFaint">
            {' '}and{' '}
          </Text>
          <Pressable
            onPress={openPrivacy}
            hitSlop={theme.hitSlop}
            accessibilityRole="link"
            accessibilityLabel="Privacy Policy"
            haptic="impactLight"
            pressedScale={theme.motion.scale.press}
          >
            <Text variant="bodyS" color="ink" style={styles.legalLink}>
              Privacy Policy
            </Text>
          </Pressable>
          <Text variant="bodyS" color="inkFaint">
            .
          </Text>
        </View>
      </View>
      <View style={styles.ctaBlock}>
        <Button
          label="SEND CODE"
          variant="primary"
          size="md"
          style={styles.ctaButton}
          disabled={!enoughDigits || !valid}
          onPress={onSubmit}
        />
      </View>
    </View>
  );
};
