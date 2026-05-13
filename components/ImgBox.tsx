import React from 'react';
import { View, Image, Text, ViewStyle } from 'react-native';
import { T } from '../theme/tokens';

export function ImgBox({
  src,
  h = 180,
  r = 16,
  label,
  children,
  style,
}: {
  src?: string | null;
  h?: number;
  r?: number;
  label?: string;
  children?: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
}) {
  return (
    <View
      style={[
        {
          width: '100%',
          height: h,
          borderRadius: r,
          overflow: 'hidden',
          backgroundColor: '#E7E5DF',
        },
        style as any,
      ]}
    >
      {src ? (
        <Image source={{ uri: src }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
      ) : (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          {label ? (
            <Text style={{ fontSize: 11, color: T.ink50, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</Text>
          ) : null}
        </View>
      )}
      {children}
    </View>
  );
}
