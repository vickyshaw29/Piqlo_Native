import React from 'react';
import { ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Screen, Text } from '@/components/atoms';
import { Header } from '@/components/organisms';
import { useTheme } from '@/theme';
import type { AccountStackParamList } from '@/types/navigation';

import { settingsSheet } from './Settings.styles';

type Props = NativeStackScreenProps<AccountStackParamList, 'Settings'>;

interface Row {
  key: string;
  value?: string;
}

const ROWS: Row[] = [
  { key: 'NOTIFICATIONS', value: 'On for drops, orders' },
  { key: 'LANGUAGE', value: 'English (India)' },
  { key: 'CURRENCY', value: 'INR · ₹' },
  { key: 'THEME', value: 'System' },
  { key: 'DOWNLOAD MY DATA' },
  { key: 'ABOUT PIQLO', value: 'v1.4.0' },
  { key: 'TERMS & PRIVACY' },
];

export const Settings = ({ navigation }: Props) => {
  const theme = useTheme();
  return (
    <Screen padded={false} bg="canvas">
      <Header variant="text" onBack={() => navigation.goBack()} backLabel="BACK" />
      <ScrollView contentContainerStyle={settingsSheet.scroll}>
        <View style={settingsSheet.hero}>
          <Text variant="eyebrowS" color="inkMuted">
            ACCOUNT
          </Text>
          <Text variant="editorial" color="ink" style={settingsSheet.heroTitle}>
            Settings.
          </Text>
        </View>
        {ROWS.map((r) => (
          <Pressable
            key={r.key}
            onPress={() => undefined}
            accessibilityRole="button"
            accessibilityLabel={r.key}
            haptic="selection"
            style={[
              settingsSheet.row,
              { borderTopColor: theme.colors.line },
            ]}
          >
            <Text variant="eyebrowS" color="ink">
              {r.key}
            </Text>
            <Text variant="bodyS" color="inkMuted">
              {r.value ? `${r.value}  →` : '→'}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </Screen>
  );
};
