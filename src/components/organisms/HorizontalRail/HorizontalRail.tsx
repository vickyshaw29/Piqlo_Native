import React from 'react';
import { View } from 'react-native';
import { FlashList, type ListRenderItem } from '@shopify/flash-list';

import { SectionHeader } from '@/components/molecules';
import { useTheme } from '@/theme';

import {
  buildContainer,
  buildContentInset,
  railSheet,
} from './HorizontalRail.styles';

export interface HorizontalRailProps<T> {
  title?: string;
  index?: string;
  items: T[];
  renderItem: ListRenderItem<T>;
  estimatedItemSize?: number;
  keyExtractor?: (item: T, index: number) => string;
  actionLabel?: string;
  onAction?: () => void;
}

export const HorizontalRail = <T,>({
  title,
  index,
  items,
  renderItem,
  keyExtractor,
  actionLabel,
  onAction,
}: HorizontalRailProps<T>) => {
  const theme = useTheme();
  return (
    <View style={buildContainer()}>
      {title ? (
        <View style={railSheet.headerWrap}>
          <SectionHeader title={title} index={index} actionLabel={actionLabel} onAction={onAction} />
        </View>
      ) : null}
      <FlashList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        horizontal
        ItemSeparatorComponent={() => <View style={railSheet.separator} />}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={buildContentInset(theme)}
      />
    </View>
  );
};
