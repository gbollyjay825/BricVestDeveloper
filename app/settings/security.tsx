import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Card } from '../../components/Card';
import { Eyebrow } from '../../components/Text';
import { Pill } from '../../components/Pill';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { T } from '../../theme/tokens';

const sessions = [
  { dev: 'iPhone 16 Pro · Lagos NG', when: 'This device', active: true },
  { dev: 'MacBook Pro · Lagos NG', when: '34 min ago', active: false },
  { dev: 'Chrome · London UK', when: '2 days ago', active: false },
];

export default function Security() {
  return (
    <Screen>
      <PageHeader title="Security" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Eyebrow>Sign-in</Eyebrow>
        <Card pad={0} style={{ marginTop: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 }}>
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                backgroundColor: '#EEF2FF',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icons.face size={18} color="#4338CA" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 14 }}>Face ID</Text>
              <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>Active on this device</Text>
            </View>
            <Icons.chevR size={16} color={T.ink50} />
          </View>
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Two-factor authentication</Eyebrow>
        <Card pad={16} style={{ marginTop: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                backgroundColor: T.successBg,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icons.check size={18} color={T.success} stroke={2.5} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 14 }}>Authenticator app</Text>
              <Text style={{ fontSize: 12, color: T.ink50, marginTop: 4 }}>1Password · enabled 14 Mar 2026</Text>
            </View>
            <Pill tone="success">On</Pill>
          </View>
          <View
            style={{
              marginTop: 14,
              paddingTop: 14,
              borderTopWidth: 1,
              borderTopColor: T.hairline,
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 11,
                backgroundColor: '#F3F1ED',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icons.chat size={18} color={T.ink50} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '600', fontSize: 14 }}>SMS backup</Text>
              <Text style={{ fontSize: 12, color: T.ink50, marginTop: 2 }}>+234 ••• ••• 9020</Text>
            </View>
            <Pill tone="neutral">Add</Pill>
          </View>
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Recent sessions</Eyebrow>
        <Card pad={0} style={{ marginTop: 10 }}>
          {sessions.map((s, i, arr) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 16,
                borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                borderBottomColor: T.hairline,
              }}
            >
              <View
                style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: s.active ? T.success : T.hairline }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 13 }}>{s.dev}</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>{s.when}</Text>
              </View>
              {s.active ? (
                <Pill tone="success">Active</Pill>
              ) : (
                <Text style={{ fontSize: 12, color: T.error, fontWeight: '600' }}>End</Text>
              )}
            </View>
          ))}
        </Card>

        <Btn variant="secondary" style={{ marginTop: 22 }}>
          Change password
        </Btn>
      </View>
    </Screen>
  );
}
