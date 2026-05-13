import React from 'react';
import { View, Text } from 'react-native';
import { T, palette } from '../theme/tokens';
import { Icons } from './Icons';

export function Input({
  label,
  value,
  mono,
  rightHint,
  optional,
}: {
  label: string;
  value: string;
  mono?: boolean;
  rightHint?: string;
  optional?: boolean;
}) {
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
        <Text style={{ fontSize: 12, fontWeight: '600', color: T.ink70, letterSpacing: -0.1 }}>{label}</Text>
        {optional ? <Text style={{ fontSize: 11, color: T.ink50 }}>Optional</Text> : null}
      </View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          height: 48,
          paddingHorizontal: 14,
          backgroundColor: '#fff',
          borderWidth: 1,
          borderColor: T.hairline,
          borderRadius: 12,
        }}
      >
        <Text
          style={{
            flex: 1,
            fontSize: 14,
            fontWeight: '500',
            color: T.ink,
            letterSpacing: mono ? 0 : -0.2,
            fontVariant: mono ? ['tabular-nums'] : undefined,
          }}
        >
          {value}
        </Text>
        {rightHint ? <Text style={{ fontSize: 12, color: palette.p600, fontWeight: '600' }}>{rightHint}</Text> : null}
      </View>
    </View>
  );
}

export function Picker({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <Text style={{ fontSize: 12, fontWeight: '600', color: T.ink70, letterSpacing: -0.1, marginBottom: 6 }}>{label}</Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          height: 48,
          paddingHorizontal: 14,
          backgroundColor: '#fff',
          borderWidth: 1,
          borderColor: T.hairline,
          borderRadius: 12,
        }}
      >
        <Text style={{ flex: 1, fontSize: 14, fontWeight: '500', color: T.ink }}>{value}</Text>
        <Icons.chevD size={18} color={T.ink50} />
      </View>
    </View>
  );
}

export function Textarea({ label, value, chars }: { label: string; value: string; chars?: string }) {
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
        <Text style={{ fontSize: 12, fontWeight: '600', color: T.ink70 }}>{label}</Text>
        {chars ? <Text style={{ fontSize: 11, color: T.ink50 }}>{chars}</Text> : null}
      </View>
      <View
        style={{
          minHeight: 80,
          paddingVertical: 12,
          paddingHorizontal: 14,
          backgroundColor: '#fff',
          borderWidth: 1,
          borderColor: T.hairline,
          borderRadius: 12,
        }}
      >
        <Text style={{ fontSize: 14, fontWeight: '500', color: T.ink, lineHeight: 21 }}>{value}</Text>
      </View>
    </View>
  );
}

export function StepBar({ current, total }: { current: number; total: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 4, marginTop: 4 }}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 999,
            backgroundColor: i < current ? palette.p500 : T.hairline,
          }}
        />
      ))}
    </View>
  );
}

export function CheckChip({ label, status }: { label: string; status: string }) {
  const verified = status === 'verified';
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingVertical: 3,
        paddingHorizontal: 8,
        borderRadius: 999,
        backgroundColor: verified ? T.successBg : T.warnBg,
      }}
    >
      {verified ? <Icons.check size={10} color={T.success} stroke={3} /> : <Icons.bolt size={10} color={T.warn} />}
      <Text
        style={{
          fontSize: 10,
          fontWeight: '600',
          color: verified ? T.success : T.warn,
          letterSpacing: 0.3,
          textTransform: 'uppercase',
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export function Hint({ children }: { children: React.ReactNode }) {
  return <Text style={{ fontSize: 11, color: T.ink50, lineHeight: 16 }}>{children}</Text>;
}
