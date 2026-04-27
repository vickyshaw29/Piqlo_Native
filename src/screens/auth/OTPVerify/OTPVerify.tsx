import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CommonActions } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

import { otpSheet } from './OTPVerify.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'OTPVerify'>;

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

const formatTimer = (s: number): string => `0:${s.toString().padStart(2, '0')}`;

export const OTPVerify = ({ route, navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [code, setCode] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const valid = code.every((c) => c.length === 1);

  useEffect(() => {
    if (seconds <= 0) {
      return;
    }
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  useEffect(() => {
    if (!valid) return undefined;
    const t = setTimeout(() => {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Onboarding' as never }],
        }),
      );
    }, 280);
    return () => clearTimeout(t);
  }, [valid, navigation]);

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...code];
    next[index] = digit;
    setCode(next);
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, key: string) => {
    if (key === 'Backspace' && code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const onContinue = () => {
    if (valid) {
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Onboarding' as never }],
        }),
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={[otpSheet.flex, { backgroundColor: theme.colors.canvas }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={[otpSheet.flex, { paddingTop: insets.top }]}>
        <View style={otpSheet.topNav}>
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
        <View style={otpSheet.body}>
          <Text variant="eyebrowM" color="inkMuted" style={otpSheet.eyebrow}>
            VERIFY
          </Text>
          <Text variant="displayM" color="ink" style={otpSheet.title}>
            Enter the code.
          </Text>
          <View style={otpSheet.metaRow}>
            <Text variant="bodyM" color="inkMuted">
              {`Sent to ${route.params.phone}`}
            </Text>
            <Text variant="bodyM" color="inkFaint" style={otpSheet.metaSep}>
              ·
            </Text>
            <Pressable
              onPress={() => navigation.goBack()}
              hitSlop={theme.hitSlop}
              accessibilityRole="button"
              accessibilityLabel="Edit phone number"
            >
              <Text variant="bodyM" color="ink" underline>
                Edit
              </Text>
            </Pressable>
          </View>
          <View style={otpSheet.digitsRow}>
            {code.map((digit, idx) => (
              <View
                key={idx}
                style={[
                  otpSheet.digitBox,
                  {
                    borderBottomColor: digit
                      ? theme.colors.lineStrong
                      : theme.colors.line,
                  },
                ]}
              >
                <TextInput
                  ref={(r) => {
                    inputRefs.current[idx] = r;
                  }}
                  value={digit}
                  onChangeText={(v) => handleChange(idx, v)}
                  onKeyPress={({ nativeEvent }) =>
                    handleKeyDown(idx, nativeEvent.key)
                  }
                  keyboardType="number-pad"
                  maxLength={1}
                  autoFocus={idx === 0}
                  cursorColor={theme.colors.ink}
                  selectionColor={theme.colors.ink}
                  style={[otpSheet.digitInput, { color: theme.colors.ink }]}
                />
              </View>
            ))}
          </View>
          <View style={otpSheet.resendRow}>
            {seconds > 0 ? (
              <Text variant="eyebrowS" color="inkFaint">
                {`RESEND IN ${formatTimer(seconds)}`}
              </Text>
            ) : (
              <Pressable
                onPress={() => setSeconds(RESEND_SECONDS)}
                accessibilityRole="button"
                accessibilityLabel="Resend code"
                haptic="selection"
              >
                <Text variant="eyebrowS" color="ink" underline>
                  RESEND CODE
                </Text>
              </Pressable>
            )}
          </View>
        </View>
        <View
          style={[
            otpSheet.bottomBlock,
            { paddingBottom: insets.bottom + 12 },
          ]}
        >
          <Button
            label="Continue"
            variant="primary"
            size="md"
            disabled={!valid}
            onPress={onContinue}
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};
