import React from 'react';
import { ScrollView, View } from 'react-native';

import { Screen } from '@/components/atoms';
import { Header, type HeaderProps } from '@/components/organisms';
import { useTheme } from '@/theme';

export interface FormScreenTemplateProps {
  header: HeaderProps;
  children: React.ReactNode;
  footer?: React.ReactNode;
  scrollEnabled?: boolean;
}

export const FormScreenTemplate = ({
  header,
  children,
  footer,
  scrollEnabled = true,
}: FormScreenTemplateProps) => {
  const theme = useTheme();
  return (
    <Screen padded={false} bottomBar={footer}>
      <Header {...header} />
      {scrollEnabled ? (
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: theme.layout.screenPaddingH,
            paddingBottom: theme.spacing['10'],
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View
          style={{
            flex: 1,
            paddingHorizontal: theme.layout.screenPaddingH,
          }}
        >
          {children}
        </View>
      )}
    </Screen>
  );
};
