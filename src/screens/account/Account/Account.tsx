import React from 'react';
import { Alert, ScrollView, StatusBar, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Icon, Pressable, Text } from '@/components/atoms';
import { useAuthStore } from '@/store';
import { useTheme } from '@/theme';
import type { AccountStackParamList } from '@/types/navigation';

import { accountSheet } from './Account.styles';

type Props = NativeStackScreenProps<AccountStackParamList, 'Account'>;

interface RowItem {
  key: string;
  label: string;
  route?: keyof AccountStackParamList;
  destructive?: boolean;
  group: 'commerce' | 'profile' | 'preferences' | 'support' | 'logout';
}

const ROWS: RowItem[] = [
  { key: 'orders', label: 'ORDERS', route: 'Orders', group: 'commerce' },
  { key: 'wishlist', label: 'WISHLIST', group: 'commerce' },
  { key: 'addresses', label: 'ADDRESSES', route: 'Addresses', group: 'commerce' },
  { key: 'payments', label: 'PAYMENT METHODS', route: 'PaymentMethods', group: 'commerce' },
  { key: 'tier', label: 'ATELIER TIER', route: 'AtelierTier', group: 'profile' },
  { key: 'size', label: 'SIZE PROFILE', route: 'SizeProfile', group: 'profile' },
  { key: 'styledna', label: 'STYLE DNA', route: 'StyleDNAEdit', group: 'profile' },
  { key: 'settings', label: 'SETTINGS', route: 'Settings', group: 'preferences' },
  { key: 'support', label: 'SUPPORT', route: 'Support', group: 'support' },
  { key: 'logout', label: 'LOG OUT', destructive: true, group: 'logout' },
];

export const Account = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const signOut = useAuthStore((s) => s.signOut);
  const tierProgress = 0.34;
  const amountToNext = 38500;

  const confirmLogout = () => {
    Alert.alert(
      'Log out',
      'You will need to sign in again to view your orders, wishlist, and saved details.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log out', style: 'destructive', onPress: signOut },
      ],
    );
  };

  const handleRowPress = (row: RowItem) => {
    if (row.key === 'logout') {
      confirmLogout();
      return;
    }
    if (row.route) {
      navigation.navigate(row.route as never);
    }
  };

  const formatINR = (n: number): string =>
    `₹${n.toLocaleString('en-IN')}`;

  const groups: RowItem['group'][] = [
    'commerce',
    'profile',
    'preferences',
    'support',
    'logout',
  ];

  return (
    <View style={[accountSheet.flex, { backgroundColor: theme.colors.canvas }]}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <View
          style={[
            accountSheet.topNav,
            { borderBottomColor: theme.colors.line },
          ]}
        >
          <Text variant="eyebrowL" color="ink">
            PROFILE
          </Text>
        </View>
      </View>
      <ScrollView
        contentContainerStyle={accountSheet.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            accountSheet.identityCard,
            { borderBottomColor: theme.colors.line },
          ]}
        >
          <View style={accountSheet.nameRow}>
            <Text variant="headingL" color="ink">
              Vicky Prasad
            </Text>
            <View
              style={[
                accountSheet.tierPill,
                { borderColor: theme.colors.line },
              ]}
            >
              <Text variant="labelS" color="ink">
                SILVER
              </Text>
            </View>
          </View>
          <View style={accountSheet.progressLabel}>
            <Text variant="eyebrowS" color="inkMuted">
              LEVEL PROGRESS
            </Text>
            <Text variant="eyebrowS" color="inkMuted">
              {`${formatINR(amountToNext)} TO GOLD`}
            </Text>
          </View>
          <View
            style={[
              accountSheet.progressTrack,
              { backgroundColor: theme.colors.progressTrack },
            ]}
          >
            <View
              style={[
                accountSheet.progressFill,
                {
                  width: `${tierProgress * 100}%`,
                  backgroundColor: theme.colors.ink,
                },
              ]}
            />
          </View>
        </View>
        <View style={accountSheet.rowGroup}>
          {groups.map((group, gIdx) => (
            <View key={group}>
              {ROWS.filter((r) => r.group === group).map((row) => (
                <Pressable
                  key={row.key}
                  onPress={() => handleRowPress(row)}
                  style={[
                    accountSheet.row,
                    { borderBottomColor: theme.colors.line },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel={row.label}
                  haptic="selection"
                  pressedScale={theme.motion.scale.pressTight}
                >
                  <Text
                    variant="eyebrowM"
                    color={row.destructive ? 'error' : 'ink'}
                  >
                    {row.label}
                  </Text>
                  <View style={accountSheet.rowEnd}>
                    {!row.destructive ? (
                      <Icon
                        name="ArrowRight"
                        size="xs"
                        color="inkMuted"
                        weight="regular"
                      />
                    ) : null}
                  </View>
                </Pressable>
              ))}
              {gIdx < groups.length - 1 ? (
                <View style={accountSheet.groupGap} />
              ) : null}
            </View>
          ))}
        </View>
        <View style={accountSheet.versionRow}>
          <Text variant="eyebrowS" color="inkFaint">
            PIQLO · v0.1.0
          </Text>
        </View>
      </ScrollView>
    </View>
  );
};
