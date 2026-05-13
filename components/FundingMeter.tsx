import React from 'react';
import { View, Text } from 'react-native';
import { T, palette } from '../theme/tokens';
import { Progress } from './Progress';
import { fmt } from '../lib/format';

export function FundingMeter({
  raised,
  target,
  investors,
  daysLeft,
}: {
  raised: number;
  target: number;
  investors: number;
  daysLeft?: number | null;
}) {
  const pct = Math.min(100, (raised / target) * 100);
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
        <Text style={{ fontWeight: '700', fontSize: 16, letterSpacing: -0.4 }}>
          {fmt.ngnShort(raised)}{' '}
          <Text style={{ color: T.ink50, fontWeight: '500', fontSize: 13 }}>/ {fmt.ngnShort(target)}</Text>
        </Text>
        <Text style={{ fontSize: 13, fontWeight: '700', color: palette.p600 }}>{pct.toFixed(0)}%</Text>
      </View>
      <Progress value={pct} />
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
        <Text style={{ fontSize: 11, color: T.ink50 }}>
          <Text style={{ color: T.ink, fontWeight: '700' }}>{investors}</Text> investors
        </Text>
        {daysLeft != null && (
          <Text style={{ fontSize: 11, color: T.ink50 }}>
            <Text style={{ color: T.ink, fontWeight: '700' }}>{daysLeft}</Text> days to close
          </Text>
        )}
      </View>
    </View>
  );
}
