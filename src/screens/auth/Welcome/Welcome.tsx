import React, { useMemo } from 'react';
import { StatusBar, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Text } from '@/components/atoms';
import { Button } from '@/components/molecules';
import { useTheme } from '@/theme';
import type { AuthStackParamList } from '@/types/navigation';

import { buildWelcomeStyles } from './Welcome.styles';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

const HERO_URI =
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=85&auto=format&fit=crop';
const COOL_TONE_OVERLAY = { backgroundColor: 'rgba(180, 195, 210, 0.13)' };

export const Welcome = ({ navigation }: Props) => {
  const theme = useTheme();
  const { top, bottom } = useSafeAreaInsets();
  const styles = useMemo(
    () => buildWelcomeStyles(theme, top, bottom),
    [theme, top, bottom],
  );
  const topScrimColors = useMemo(
    () => [...theme.gradients.photoOverlayTop],
    [theme.gradients.photoOverlayTop],
  );
  const bottomScrimColors = useMemo(
    () => [...theme.gradients.photoOverlayBottom],
    [theme.gradients.photoOverlayBottom],
  );
  const coolOverlayStyle = useMemo(
    () => [styles.coolOverlay, COOL_TONE_OVERLAY],
    [styles.coolOverlay],
  );

  const goToAuth = () => navigation.navigate('PhoneEntry');

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <View style={styles.hero}>
        <FastImage
          style={styles.heroImage}
          source={{ uri: HERO_URI }}
          resizeMode={FastImage.resizeMode.cover}
        />
        {/* photographic cool-tone correction — not a UI color, no token equivalent */}
        <View style={coolOverlayStyle} pointerEvents="none" />
        <LinearGradient
          style={styles.scrimTop}
          colors={topScrimColors}
          pointerEvents="none"
        />
        <LinearGradient
          style={styles.scrimBottom}
          colors={bottomScrimColors}
          locations={[0, 0.5, 1]}
          pointerEvents="none"
        />
      </View>

      <View style={styles.copyBlock}>
        <View style={styles.eyebrowRow}>
          <Text variant="eyebrowS" color="inkInverse">
            PIQLO
          </Text>
          <Text variant="eyebrowS" color="inkInverse">
            ·
          </Text>
          <Text variant="eyebrowS" color="inkInverse">
            INDIA
          </Text>
        </View>
        <Text variant="editorial" color="inkInverse" style={styles.headline}>
          A wardrobe,{'\n'}not a feed.
        </Text>
        <Text variant="bodyM" color="inkInverse">
          Considered fashion, brand-direct. Made for the Indian climate and your closet.
        </Text>
      </View>

      <View style={styles.ctaBlock}>
        <View style={styles.ctaRow}>
          <Button
            label="SIGN IN"
            variant="outlineInverse"
            style={styles.ctaButton}
            onPress={goToAuth}
          />
          <Button
            label="CREATE ACCOUNT"
            variant="primary"
            style={styles.ctaButton}
            onPress={goToAuth}
          />
        </View>
      </View>
    </View>
  );
};
