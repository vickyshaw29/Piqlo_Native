import React, { forwardRef, useState } from 'react';
import {
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { Icon, type IconName, Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import {
  buildField,
  buildFieldError,
  buildFieldFocused,
  buildLabelMargin,
  buildTextInput,
  inputSheet,
} from './Input.styles';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  helper?: string;
  error?: string;
  leadingIcon?: IconName;
  trailingIcon?: IconName;
  onTrailingPress?: () => void;
  showPasswordToggle?: boolean;
  containerStyle?: ViewStyle;
}

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      helper,
      error,
      leadingIcon,
      trailingIcon,
      onTrailingPress,
      showPasswordToggle,
      secureTextEntry,
      onFocus,
      onBlur,
      containerStyle,
      ...rest
    },
    ref,
  ) => {
    const theme = useTheme();
    const [focused, setFocused] = useState(false);
    const [secured, setSecured] = useState(Boolean(secureTextEntry));

    const fieldStyle = [
      buildField(theme),
      focused ? buildFieldFocused(theme) : null,
      error ? buildFieldError(theme) : null,
    ];

    const handleToggleSecure = () => setSecured((prev) => !prev);
    const showToggle = Boolean(showPasswordToggle && secureTextEntry);

    return (
      <View style={[inputSheet.wrap, containerStyle]}>
        {label ? (
          <View style={buildLabelMargin(theme)}>
            <Text variant="eyebrowM" color={error ? 'error' : 'inkMuted'}>
              {label}
            </Text>
          </View>
        ) : null}
        <View style={fieldStyle}>
          <View style={inputSheet.fieldRow}>
            {leadingIcon ? (
              <View style={inputSheet.leading}>
                <Icon name={leadingIcon} size="sm" color="inkMuted" />
              </View>
            ) : null}
            <TextInput
              ref={ref}
              {...rest}
              secureTextEntry={secured}
              placeholderTextColor={theme.colors.inkFaint}
              cursorColor={theme.colors.ink}
              selectionColor={theme.colors.ink}
              onFocus={(e) => {
                setFocused(true);
                onFocus?.(e);
              }}
              onBlur={(e) => {
                setFocused(false);
                onBlur?.(e);
              }}
              style={buildTextInput(theme)}
            />
            {showToggle ? (
              <Pressable
                onPress={handleToggleSecure}
                style={inputSheet.trailing}
                hitSlop={theme.hitSlop}
                accessibilityRole="button"
                accessibilityLabel={secured ? 'Show password' : 'Hide password'}
                haptic="selection"
              >
                <Text variant="labelS" color="inkMuted">
                  {secured ? 'SHOW' : 'HIDE'}
                </Text>
              </Pressable>
            ) : trailingIcon ? (
              <Pressable
                onPress={onTrailingPress}
                style={inputSheet.trailing}
                hitSlop={theme.hitSlop}
                accessibilityRole="button"
                accessibilityLabel="Field action"
                haptic="selection"
              >
                <Icon name={trailingIcon} size="sm" color="inkMuted" />
              </Pressable>
            ) : null}
          </View>
        </View>
        {(helper || error) ? (
          <View style={inputSheet.helperWrap}>
            <Text variant="bodyS" color={error ? 'error' : 'inkMuted'}>
              {error ?? helper}
            </Text>
          </View>
        ) : null}
      </View>
    );
  },
);

Input.displayName = 'Input';
