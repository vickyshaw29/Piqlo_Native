import React from 'react';
import { View } from 'react-native';

import { Screen, type ScreenProps } from '@/components/atoms';
import { Header, type HeaderProps } from '@/components/organisms';

export interface ScreenTemplateProps extends Omit<ScreenProps, 'children'> {
  header?: HeaderProps;
  bottomBar?: React.ReactNode;
  children: React.ReactNode;
}

export const ScreenTemplate = ({
  header,
  bottomBar,
  children,
  ...screenProps
}: ScreenTemplateProps) => (
  <Screen {...screenProps} bottomBar={bottomBar} padded={false}>
    {header ? <Header {...header} /> : null}
    <View style={{ flex: 1, paddingHorizontal: screenProps.padded === false ? 0 : 20 }}>
      {children}
    </View>
  </Screen>
);
