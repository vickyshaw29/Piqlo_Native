import React, { useEffect } from 'react';
import { StatusBar, View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { Text } from '@/components/atoms';
import { useTheme } from '@/theme';

const styles = StyleSheet.create({
  flex: { flex: 1 },
  topBar: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 120,
  },
  spinnerWrap: {
    width: 64,
    height: 64,
    marginBottom: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinnerRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.5,
    borderTopColor: 'transparent',
  },
  copy: {
    textAlign: 'center',
    marginBottom: 12,
  },
  body2: {
    textAlign: 'center',
    marginBottom: 36,
  },
  meta: {
    textAlign: 'center',
  },
});

interface PaymentLoadingProps {
  onComplete?: () => void;
}

export const PaymentLoading = ({ onComplete }: PaymentLoadingProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 1000,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
    if (onComplete) {
      const t = setTimeout(onComplete, 2000);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [onComplete, rotation]);

  const spinnerStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={[styles.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View style={[styles.topBar, { borderBottomColor: theme.colors.line }]}>
          <Text variant="eyebrowM" color="ink">
            SECURED BY RAZORPAY
          </Text>
        </View>
      </View>
      <View style={styles.body}>
        <View style={styles.spinnerWrap}>
          <Animated.View
            style={[
              styles.spinnerRing,
              spinnerStyle,
              { borderColor: theme.colors.ink, borderTopColor: 'transparent' },
            ]}
          />
        </View>
        <Text variant="editorialM" color="ink" style={styles.copy}>
          Connecting to your bank.
        </Text>
        <Text variant="bodyS" color="inkMuted" style={styles.body2}>
          Do not close this screen. We are handing off to your UPI app.
        </Text>
        <Text variant="eyebrowS" color="inkMuted" style={styles.meta}>
          ORDER ID · PQ240426A14
        </Text>
      </View>
    </View>
  );
};
