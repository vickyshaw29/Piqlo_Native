import React from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { Pressable, Text } from '@/components/atoms';
import { mockEditorial } from '@/mock';
import { useTheme } from '@/theme';
import type { HomeStackParamList } from '@/types/navigation';

import { editorialDetailSheet } from './EditorialDetail.styles';

type Props = NativeStackScreenProps<HomeStackParamList, 'EditorialDetail'>;

const PARAGRAPH_TWO =
  'We trace its turn from undergarment to artefact, and pick eight that get the proportions right. The cuff that does not roll. The hem that sits at the hipbone. Cotton heavy enough to hold its shape after the wash.';

export const EditorialDetail = ({ navigation, route }: Props) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const issue =
    mockEditorial.find((i) => i.id === route.params.issueId) ??
    mockEditorial[0];

  return (
    <View
      style={[editorialDetailSheet.flex, { backgroundColor: theme.colors.canvas }]}
    >
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.canvas} />
      <ScrollView
        style={editorialDetailSheet.flex}
        contentContainerStyle={editorialDetailSheet.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[editorialDetailSheet.meta, { paddingTop: insets.top + 56 }]}>
          <Text
            variant="eyebrowS"
            color="inkMuted"
            style={editorialDetailSheet.eyebrow}
          >
            {`${issue.number} · ${issue.date}`}
          </Text>
          <Text
            variant="editorial"
            color="ink"
            style={editorialDetailSheet.title}
          >
            {issue.title}
          </Text>
          <Text
            variant="eyebrowS"
            color="inkMuted"
            style={editorialDetailSheet.byline}
          >
            {`BY ${issue.author.toUpperCase()} · ${issue.readTimeMinutes} MIN READ`}
          </Text>
        </View>
        <View
          style={[
            editorialDetailSheet.imageWrap,
            { backgroundColor: theme.colors.placeholderBg },
          ]}
        >
          <FastImage
            source={{ uri: issue.imageUri }}
            style={editorialDetailSheet.image}
            resizeMode={FastImage.resizeMode.cover}
          />
        </View>
        <View style={editorialDetailSheet.body}>
          <Text
            variant="bodyL"
            color="ink"
            style={editorialDetailSheet.paragraph}
          >
            {issue.body}
          </Text>
          <Text variant="bodyL" color="ink" style={editorialDetailSheet.paragraph}>
            {PARAGRAPH_TWO}
          </Text>
        </View>
      </ScrollView>
      <View
        style={[
          editorialDetailSheet.topNav,
          {
            paddingTop: insets.top + 8,
            backgroundColor: theme.colors.canvas,
          },
        ]}
      >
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
        <Pressable
          onPress={() => undefined}
          hitSlop={theme.hitSlop}
          accessibilityRole="button"
          accessibilityLabel="Bag"
        >
          <Text variant="eyebrowM" color="ink">
            BAG (0)
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
