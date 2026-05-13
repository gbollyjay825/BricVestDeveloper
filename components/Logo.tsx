import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { palette } from '../theme/tokens';

export function Logo({ size = 28, color }: { size?: number; color?: string }) {
  const c = color || palette.p500;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Svg width={size * 0.85} height={size * 0.85} viewBox="0 0 24 24" fill="none">
        <Rect x="2" y="9" width="20" height="13" rx="2" fill={c} opacity={0.2} />
        <Path d="M12 2L2 9h20L12 2z" fill={c} />
        <Rect x="6" y="13" width="4" height="6" fill={c} opacity={0.9} />
        <Rect x="14" y="13" width="4" height="6" fill={c} opacity={0.9} />
      </Svg>
      <Text style={{ fontWeight: '800', fontSize: size, letterSpacing: -1, color: c }}>BricVest</Text>
    </View>
  );
}
