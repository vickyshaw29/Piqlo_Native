import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  View,
  type StatusBarStyle,
  type ViewStyle,
} from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';
import type { ColorKey } from '@/theme';

import { buildContainer, screenStyles } from './Screen.styles';

export interface ScreenProps {
  children: React.ReactNode;
  padded?: boolean;
  scroll?: boolean;
  bg?: ColorKey;
  statusBarStyle?: StatusBarStyle;
  edges?: ReadonlyArray<Edge>;
  bottomBar?: React.ReactNode;
  contentContainerStyle?: ViewStyle;
  keyboardOffset?: number;
}

export const Screen = ({
  children,
  padded = true,
  scroll = false,
  bg = 'canvas',
  statusBarStyle,
  edges = ['top', 'left', 'right'],
  bottomBar,
  contentContainerStyle,
  keyboardOffset = 0,
}: ScreenProps) => {
  const theme = useTheme();
  const backgroundColor = theme.colors[bg];
  const resolvedBarStyle: StatusBarStyle =
    statusBarStyle ?? (theme.scheme === 'dark' ? 'light-content' : 'dark-content');
  const containerStyle = buildContainer(theme, padded);

  if (scroll) {
    return (
      <SafeAreaView edges={edges} style={[screenStyles.flex, { backgroundColor }]}>
        <StatusBar barStyle={resolvedBarStyle} backgroundColor={backgroundColor} />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={keyboardOffset}
          style={screenStyles.flex}
        >
          <ScrollView
            contentContainerStyle={[containerStyle, contentContainerStyle]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
          {bottomBar}
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={edges} style={[screenStyles.flex, { backgroundColor }]}>
      <StatusBar barStyle={resolvedBarStyle} backgroundColor={backgroundColor} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={keyboardOffset}
        style={screenStyles.flex}
      >
        <View style={[screenStyles.flex, containerStyle, contentContainerStyle]}>{children}</View>
        {bottomBar}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
