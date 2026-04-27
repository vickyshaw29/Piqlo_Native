import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Toast, type ToastProps } from '@/components/molecules';
import { useTheme } from '@/theme';

export interface ToastInstance extends ToastProps {
  id: string;
  duration?: number;
}

export interface ToastHostProps {
  toasts: ToastInstance[];
  onDismiss: (id: string) => void;
}

const hostSheet = StyleSheet.create({
  host: {
    position: 'absolute',
    left: 0,
    right: 0,
  },
});

export const ToastHost = ({ toasts, onDismiss }: ToastHostProps) => {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const [visible, setVisible] = useState<string[]>([]);

  useEffect(() => {
    const ids = toasts.map((t) => t.id);
    setVisible(ids);
    const timers = toasts.map((t) =>
      setTimeout(() => onDismiss(t.id), t.duration ?? 3200),
    );
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [toasts, onDismiss]);

  return (
    <View
      pointerEvents="box-none"
      style={[
        hostSheet.host,
        { bottom: insets.bottom + theme.spacing['4'], zIndex: theme.zIndex.toast },
      ]}
    >
      {toasts
        .filter((t) => visible.includes(t.id))
        .map((toast) => (
          <Animated.View
            key={toast.id}
            entering={FadeInDown.duration(theme.motion.duration.base)}
            exiting={FadeOutDown.duration(theme.motion.duration.fast)}
          >
            <Toast {...toast} />
          </Animated.View>
        ))}
    </View>
  );
};
