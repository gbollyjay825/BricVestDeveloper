import React from 'react';
import { View, Text } from 'react-native';
import { T, palette } from '../theme/tokens';

export function StatCard({
  label,
  value,
  sub,
  delta,
  deltaTone = 'success',
  icon,
  dark = false,
  color,
}: {
  label: string;
  value: string;
  sub?: string;
  delta?: string;
  deltaTone?: 'success' | 'error' | 'neutral';
  icon?: React.ReactNode;
  dark?: boolean;
  color?: string;
}) {
  const bg = dark ? T.ink : '#fff';
  const fg = dark ? '#fff' : T.ink;
  const muted = dark ? 'rgba(255,255,255,0.6)' : T.ink50;
  return (
    <View
      style={{
        backgroundColor: bg,
        borderRadius: 18,
        padding: 14,
        paddingBottom: 16,
        borderWidth: dark ? 0 : 1,
        borderColor: T.hairline,
        flex: 1,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Text
          style={{
            fontSize: 10,
            letterSpacing: 1.2,
            textTransform: 'uppercase',
            color: muted,
            fontWeight: '500',
          }}
        >
          {label}
        </Text>
        {icon ? <View style={{ marginLeft: 8 }}>{icon}</View> : null}
      </View>
      <Text style={{ fontSize: 26, fontWeight: '700', letterSpacing: -1, marginTop: 8, color: fg }}>{value}</Text>
      {(sub || delta) && (
        <View style={{ flexDirection: 'row', gap: 6, alignItems: 'baseline', marginTop: 6 }}>
          {delta ? (
            <Text
              style={{
                fontSize: 11,
                fontWeight: '700',
                color: deltaTone === 'success' ? T.success : deltaTone === 'error' ? T.error : muted,
              }}
            >
              {delta}
            </Text>
          ) : null}
          {sub ? <Text style={{ fontSize: 11, color: muted, fontWeight: '500' }}>{sub}</Text> : null}
        </View>
      )}
    </View>
  );
}
