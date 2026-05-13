import React from 'react';
import { View, Text, Image } from 'react-native';
import { palette } from '../theme/tokens';

export function Avatar({ name = 'CO', size = 40, src }: { name?: string; size?: number; src?: string }) {
  const initials = name.replace(/\./g, '').split(' ').map((s) => s[0]).join('').slice(0, 2).toUpperCase();
  if (src) {
    return <Image source={{ uri: src }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  }
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: palette.p500,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: '#fff', fontWeight: '700', fontSize: size * 0.36 }}>{initials}</Text>
    </View>
  );
}
