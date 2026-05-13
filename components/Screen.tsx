import React from 'react';
import { View, ScrollView, StatusBar, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DevTabBar } from './DevTabBar';

export function Screen({
  children,
  bg = '#FAFAFA',
  dark = false,
  scroll = true,
  tab,
  noPad = false,
  contentStyle,
}: {
  children: React.ReactNode;
  bg?: string;
  dark?: boolean;
  scroll?: boolean;
  tab?: 'home' | 'properties' | 'funding' | 'payouts' | 'profile';
  noPad?: boolean;
  contentStyle?: ViewStyle;
}) {
  const insets = useSafeAreaInsets();
  const paddingTop = noPad ? 0 : Math.max(8, insets.top);
  const paddingBottom = tab ? 84 : Math.max(8, insets.bottom);

  const inner = (
    <View style={{ paddingTop, paddingBottom, minHeight: '100%' }}>{children}</View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
      {scroll ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={contentStyle}
          showsVerticalScrollIndicator={false}
        >
          {inner}
        </ScrollView>
      ) : (
        inner
      )}
      {tab ? <DevTabBar active={tab} /> : null}
    </View>
  );
}
