import React, { forwardRef } from 'react';
import { TextInput, View } from 'react-native';

import { Icon, Pressable } from '@/components/atoms';
import { useTheme } from '@/theme';

import { buildContainer, buildInput, searchSheet } from './SearchBar.styles';

export interface SearchBarProps {
  value: string;
  onChangeText: (value: string) => void;
  onSubmit?: () => void;
  onCancel?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export const SearchBar = forwardRef<TextInput, SearchBarProps>(
  ({ value, onChangeText, onSubmit, onCancel, placeholder = 'Search', autoFocus }, ref) => {
    const theme = useTheme();
    const showClear = value.length > 0;

    return (
      <View style={buildContainer(theme)}>
        <View style={searchSheet.iconLeading}>
          <Icon name="MagnifyingGlass" size="sm" color="inkMuted" />
        </View>
        <TextInput
          ref={ref}
          value={value}
          onChangeText={onChangeText}
          onSubmitEditing={onSubmit}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.inkFaint}
          cursorColor={theme.colors.ink}
          selectionColor={theme.colors.ink}
          autoFocus={autoFocus}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
          style={buildInput(theme)}
        />
        {showClear ? (
          <Pressable
            onPress={() => onChangeText('')}
            style={searchSheet.iconTrailing}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            haptic="selection"
          >
            <Icon name="X" size="sm" color="inkMuted" weight="bold" />
          </Pressable>
        ) : onCancel ? (
          <Pressable
            onPress={onCancel}
            style={searchSheet.iconTrailing}
            hitSlop={theme.hitSlop}
            accessibilityRole="button"
            accessibilityLabel="Cancel search"
            haptic="selection"
          >
            <Icon name="X" size="sm" color="inkMuted" />
          </Pressable>
        ) : null}
      </View>
    );
  },
);

SearchBar.displayName = 'SearchBar';
