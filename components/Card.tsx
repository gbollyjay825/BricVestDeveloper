import React from 'react';
import { View, ViewStyle } from 'react-native';
import { T } from '../theme/tokens';

export function Card({
  children,
  style,
  pad = 16,
  r = 20,
  border = true,
}: {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  pad?: number;
  r?: number;
  border?: boolean;
}) {
  return (
    <View
      style={[
        {
          backgroundColor: '#fff',
          borderRadius: r,
          padding: pad,
          borderWidth: border ? 1 : 0,
          borderColor: T.hairline,
        },
        style as any,
      ]}
    >
      {children}
    </View>
  );
}
