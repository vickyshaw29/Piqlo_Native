import React from 'react';
import { StatusBar, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Text } from '@/components/atoms';
import { Button, OnboardingStepper } from '@/components/molecules';
import { fashionImage } from '@/lib/imagery';
import { useTheme } from '@/theme';
import type { OnboardingStackParamList } from '@/types/navigation';

import { notificationsSheet } from './Notifications.styles';

type Props = NativeStackScreenProps<
  OnboardingStackParamList,
  'Notifications'
>;

const HERO_URI = fashionImage('notifications', 'piqlo-notifications-hero');

export const Notifications = ({ navigation }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  const onSkip = () => navigation.navigate('OnboardingComplete');

  return (
    <View
      style={[
        notificationsSheet.flex,
        { backgroundColor: theme.colors.canvas },
      ]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <View style={{ paddingTop: insets.top }}>
        <OnboardingStepper step={5} onSkip={onSkip} />
      </View>
      <View style={notificationsSheet.photoWrap}>
        <FastImage
          source={{ uri: HERO_URI }}
          style={notificationsSheet.photo}
          resizeMode={FastImage.resizeMode.cover}
        />
      </View>
      <View style={notificationsSheet.copy}>
        <Text variant="displayM" color="ink" style={notificationsSheet.title}>
          Be the first to know.
        </Text>
        <Text
          variant="bodyM"
          color="inkMuted"
          style={notificationsSheet.subtitle}
        >
          Drops, restocks, and a quiet note when something we think you will
          like arrives.
        </Text>
      </View>
      <View
        style={[
          notificationsSheet.bottomBlock,
          { paddingBottom: insets.bottom + 12 },
        ]}
      >
        <View style={notificationsSheet.ctaRow}>
          <View style={notificationsSheet.ctaHalf}>
            <Button
              label="Not now"
              variant="secondary"
              size="md"
              onPress={() => navigation.navigate('OnboardingComplete')}
            />
          </View>
          <View style={notificationsSheet.ctaHalf}>
            <Button
              label="Notify me"
              variant="primary"
              size="md"
              onPress={() => navigation.navigate('OnboardingComplete')}
            />
          </View>
        </View>
      </View>
    </View>
  );
};
