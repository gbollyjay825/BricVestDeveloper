import React from 'react';
import { View } from 'react-native';
import { palette } from '../theme/tokens';

export function Progress({ value, color, h = 6, bg }: { value: number; color?: string; h?: number; bg?: string }) {
  return (
    <View style={{ width: '100%', height: h, borderRadius: 999, backgroundColor: bg || '#F1EFEC', overflow: 'hidden' }}>
      <View
        style={{
          width: `${Math.min(100, Math.max(0, value))}%`,
          height: '100%',
          backgroundColor: color || palette.p500,
          borderRadius: 999,
        }}
      />
    </View>
  );
}
