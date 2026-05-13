import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Pill } from '../../components/Pill';
import { Progress } from '../../components/Progress';
import { Icons } from '../../components/Icons';
import { T, palette } from '../../theme/tokens';

const sections = [
  { i: 'building' as const, t: 'Basics', s: 'Name, location, type, hero image', done: 'complete' },
  { i: 'chart' as const, t: 'Listing details', s: 'Target raise, price/sqm, ROI projection', done: 'complete' },
  { i: 'user' as const, t: 'Cap table', s: 'Total sqm, min ticket, currency', done: 'current' },
  { i: 'doc' as const, t: 'Property KYC', s: '6 documents · 0 of 6 uploaded', done: 'pending' },
  { i: 'coin' as const, t: 'Escrow & payout', s: 'Bank for funded capital', done: 'pending' },
  { i: 'camera' as const, t: 'Marketing', s: 'Renders, floor plans, brochure', done: 'pending' },
];

export default function PropertyCreate() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader
        title="New property"
        right={<Text style={{ fontSize: 13, fontWeight: '600', color: T.ink50 }}>Save draft</Text>}
      />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Eyebrow>Banana Island Villa</Eyebrow>
        <Display size={26} style={{ marginTop: 4 }}>
          Build your listing
        </Display>
        <Text style={{ color: T.ink50, fontSize: 13, marginTop: 6 }}>
          3 of 6 sections complete. Compliance review starts after section 6.
        </Text>

        <View style={{ marginTop: 14 }}>
          <Progress value={50} h={6} />
        </View>

        <View style={{ marginTop: 18, gap: 10 }}>
          {sections.map((x, i) => {
            const Icon = Icons[x.i];
            const c =
              x.done === 'complete'
                ? { bg: T.successBg, fg: T.success }
                : x.done === 'current'
                ? { bg: palette.p50, fg: palette.p600 }
                : { bg: '#F3F1ED', fg: T.ink50 };
            return (
              <Card
                key={i}
                pad={14}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  borderColor: x.done === 'current' ? palette.p300 : T.hairline,
                }}
              >
                <View
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    backgroundColor: c.bg,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {x.done === 'complete' ? (
                    <Icons.check size={16} color={c.fg} stroke={2.5} />
                  ) : x.done === 'current' ? (
                    <Icons.bolt size={16} color={c.fg} />
                  ) : (
                    <Text style={{ fontSize: 12, fontWeight: '700', color: c.fg }}>{i + 1}</Text>
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '700', fontSize: 14, letterSpacing: -0.2 }}>{x.t}</Text>
                  <Text style={{ fontSize: 12, color: T.ink50, marginTop: 2 }}>{x.s}</Text>
                </View>
                {x.done === 'current' ? <Pill tone="brand">Continue →</Pill> : <Icons.chevR size={16} color={T.ink50} />}
              </Card>
            );
          })}
        </View>

        <Card pad={14} style={{ marginTop: 18, backgroundColor: T.ink, borderColor: 'transparent' }}>
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
            <Icons.shield size={20} color="#fff" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 13, color: '#fff' }}>Compliance review · 3–5 days</Text>
              <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginTop: 4, lineHeight: 16 }}>
                Properties cannot list publicly until BricVest verifies title, valuation, and escrow setup.
              </Text>
            </View>
          </View>
        </Card>

        <Text
          onPress={() => router.push('/property-kyc/title')}
          style={{ marginTop: 22, textAlign: 'center', fontSize: 13, color: palette.p600, fontWeight: '700' }}
        >
          Open property KYC →
        </Text>
      </View>
    </Screen>
  );
}
