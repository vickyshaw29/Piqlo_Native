import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  StatusBar,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useAuthStore } from '@/store';
import { useTheme } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

import { buildOTPStyles } from './OTPVerify.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'OTPVerify'>;

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

const stripDigits = (s: string): string => s.replace(/\D/g, '');

const formatTimer = (s: number): string =>
  `0:${s.toString().padStart(2, '0')}`;

const formatPhone = (raw: string): string => {
  const digits = stripDigits(raw);
  const local = digits.startsWith('91') && digits.length > 10
    ? digits.slice(-10)
    : digits;
  if (local.length !== 10) return raw;
  return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
};

const DIGIT_TEXT_OVERRIDE = { fontSize: 28, lineHeight: 32 };

export const OTPVerify = ({ route, navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const signIn = useAuthStore((s) => s.signIn);
  const styles = useMemo(
    () => buildOTPStyles(theme, insets.top, insets.bottom),
    [theme, insets.top, insets.bottom],
  );

  const [otp, setOtp] = useState('');
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const inputRef = useRef<TextInput | null>(null);

  const digits = otp.split('');
  const enteredCount = digits.length;
  const valid = enteredCount === OTP_LENGTH;
  const formattedPhone = useMemo(
    () => formatPhone(route.params.phone),
    [route.params.phone],
  );

  const completeAuth = () => {
    signIn({
      id: `user-${stripDigits(route.params.phone)}`,
      name: 'Piqlo Member',
      phone: route.params.phone,
      tier: 'silver',
      joinedAt: Date.now(),
    });
  };

  const slotGap = theme.spacing['3'];
  const slotWidth = useMemo(() => {
    const available =
      screenWidth - theme.layout.screenPaddingH * 2 - slotGap * (OTP_LENGTH - 1);
    return Math.floor(available / OTP_LENGTH);
  }, [screenWidth, theme.layout.screenPaddingH, slotGap]);

  const slotsRowStyle = useMemo(
    () => [styles.slotsRow, { gap: slotGap }],
    [styles.slotsRow, slotGap],
  );

  useEffect(() => {
    if (seconds <= 0) return undefined;
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [seconds]);

  useEffect(() => {
    if (!valid) return undefined;
    const t = setTimeout(() => {
      completeAuth();
    }, 280);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valid]);

  const onChange = (raw: string) => {
    setOtp(stripDigits(raw).slice(0, OTP_LENGTH));
  };

  const focusInput = () => inputRef.current?.focus();

  const onResend = () => {
    setOtp('');
    setSeconds(RESEND_SECONDS);
    inputRef.current?.focus();
  };

  const onContinue = () => {
    if (!valid) return;
    completeAuth();
  };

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
          VERIFY
        </Text>
        <Text variant="editorialM" color="ink" style={styles.title}>
          Enter the code.
        </Text>
        <View style={styles.metaRow}>
          <Text variant="bodyM" color="inkMuted">
            {`Sent to ${formattedPhone}`}
          </Text>
          <Text variant="bodyM" color="inkFaint" style={styles.metaSep}>
            ·
          </Text>
          <Pressable
            onPress={() => navigation.goBack()}
            hitSlop={theme.hitSlop}
            accessibilityRole="link"
            accessibilityLabel="Edit phone number"
            haptic="impactLight"
            pressedScale={theme.motion.scale.press}
          >
            <Text variant="bodyM" color="ink" underline>
              Edit
            </Text>
          </Pressable>
        </View>
        <Pressable
          onPress={focusInput}
          accessibilityRole="button"
          accessibilityLabel="Enter verification code"
          haptic="impactLight"
          pressedScale={theme.motion.scale.press}
          style={styles.slotsWrap}
        >
          <View style={slotsRowStyle}>
            {Array.from({ length: OTP_LENGTH }).map((_, i) => {
              const filled = Boolean(digits[i]);
              const active = i === enteredCount && enteredCount < OTP_LENGTH;
              const slotStyle = [
                styles.slot,
                { width: slotWidth },
                filled ? styles.slotFilled : null,
                active ? styles.slotActive : null,
              ];
              return (
                <View key={i} style={slotStyle}>
                  {filled ? (
                    <Text variant="mono" color="ink" style={DIGIT_TEXT_OVERRIDE}>
                      {digits[i]}
                    </Text>
                  ) : null}
                </View>
              );
            })}
          </View>
          <TextInput
            ref={inputRef}
            value={otp}
            onChangeText={onChange}
            keyboardType="number-pad"
            maxLength={OTP_LENGTH}
            autoFocus
            caretHidden
            cursorColor={theme.colors.ink}
            selectionColor={theme.colors.ink}
            style={styles.hiddenInput}
            accessibilityLabel="Six digit verification code"
          />
        </Pressable>
        <View style={styles.resendRow}>
          {seconds > 0 ? (
            <Text variant="eyebrowS" color="inkFaint">
              {`RESEND IN ${formatTimer(seconds)}`}
            </Text>
          ) : (
            <Pressable
              onPress={onResend}
              hitSlop={theme.hitSlopRow}
              accessibilityRole="button"
              accessibilityLabel="Resend code"
              haptic="impactLight"
              pressedScale={theme.motion.scale.press}
            >
              <Text variant="eyebrowS" color="ink">
                RESEND
              </Text>
            </Pressable>
          )}
        </View>
      </View>
      <View style={styles.ctaBlock}>
        <Button
          label="CONTINUE"
          variant="primary"
          size="md"
          style={styles.ctaButton}
          disabled={enteredCount < OTP_LENGTH}
          onPress={onContinue}
        />
      </View>
    </View>
  );
};
