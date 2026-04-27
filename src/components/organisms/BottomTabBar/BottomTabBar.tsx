import React from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { Pressable, Text } from '@/components/atoms';
import { useTheme } from '@/theme';

import {
  buildActiveDot,
  buildContainer,
  tabBarSheet,
} from './BottomTabBar.styles';

export const BottomTabBar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        buildContainer(theme),
        { paddingBottom: Math.max(insets.bottom, 12) },
      ]}
    >
      <View style={tabBarSheet.row}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const labelSource =
            options.tabBarLabel ?? options.title ?? route.name;
          const label =
            typeof labelSource === 'string' ? labelSource : route.name;
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={tabBarSheet.tab}
              accessibilityRole="tab"
              accessibilityLabel={label}
              accessibilityState={{ selected: isFocused }}
              haptic="selection"
              pressedScale={theme.motion.scale.pressTight}
            >
              <View
                style={isFocused ? buildActiveDot(theme) : tabBarSheet.dot}
              />
              <Text variant="eyebrowS" color={isFocused ? 'ink' : 'inkMuted'}>
                {label.toUpperCase()}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};
