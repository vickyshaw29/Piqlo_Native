import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable as RNPressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  FilterSheet,
  type FilterColorOption,
  type FilterValues,
} from '@/components/organisms';
import { useTheme } from '@/theme';

import { buildPLPStyles } from './PLP.styles';

export interface PLPFilterModalProps {
  visible: boolean;
  title: string;
  initial: FilterValues;
  sizes: { id: string; label: string }[];
  colors: FilterColorOption[];
  categories: { id: string; label: string }[];
  countMatches: (draft: FilterValues) => number;
  emptyValues: FilterValues;
  onApply: (next: FilterValues) => void;
  onClose: () => void;
}

export const PLPFilterModal = ({
  visible,
  title,
  initial,
  sizes,
  colors,
  categories,
  countMatches,
  emptyValues,
  onApply,
  onClose,
}: PLPFilterModalProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const styles = useMemo(() => buildPLPStyles(theme), [theme]);
  const [draft, setDraft] = useState<FilterValues>(initial);

  useEffect(() => {
    if (visible) setDraft(initial);
  }, [visible, initial]);

  const sheetStyle = useMemo(
    () => [styles.filterSheetWrap, { top: insets.top + theme.layout.sheetTopOffset }],
    [styles.filterSheetWrap, insets.top, theme.layout.sheetTopOffset],
  );

  const previewCount = countMatches(draft);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <RNPressable style={styles.scrim} onPress={onClose} />
      <View style={sheetStyle}>
        <FilterSheet
          title={title}
          values={draft}
          previewCount={previewCount}
          sizes={sizes}
          colors={colors}
          categories={categories}
          onChange={setDraft}
          onApply={() => {
            onApply(draft);
            onClose();
          }}
          onReset={() => setDraft(emptyValues)}
          onClose={onClose}
        />
      </View>
    </Modal>
  );
};
