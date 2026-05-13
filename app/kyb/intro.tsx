import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Card } from '../../components/Card';
import { Display, Eyebrow } from '../../components/Text';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { T, palette } from '../../theme/tokens';

const steps = [
  { i: 'building' as const, t: 'Company info', s: 'CAC details, address, beneficial owners' },
  { i: 'user' as const, t: 'Directors', s: 'BVN + selfie per director with >5% ownership' },
  { i: 'doc' as const, t: 'Documents', s: 'CAC cert, MEMART, REDAN licence, tax clearance' },
  { i: 'chart' as const, t: 'Financials', s: 'Annual revenue, audited accounts, payout bank' },
];

export default function KybIntro() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Developer KYB" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8 }}>
        <View style={{ backgroundColor: palette.p50, borderRadius: 20, padding: 20, paddingVertical: 24, alignItems: 'center' }}>
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              backgroundColor: palette.p500,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icons.shield size={26} color="#fff" />
          </View>
          <Display size={22} style={{ marginTop: 14, textAlign: 'center' }}>
            Let's verify Aldgate Congress
          </Display>
          <Text style={{ color: T.ink50, marginTop: 8, fontSize: 13, lineHeight: 20, textAlign: 'center' }}>
            BricVest reviews every developer entity before listings go live. This protects 1,847 active investors.
          </Text>
        </View>

        <Eyebrow style={{ marginTop: 24 }}>What you'll need · ~12 minutes</Eyebrow>
        <View style={{ marginTop: 12, gap: 10 }}>
          {steps.map((x, i) => {
            const Icon = Icons[x.i];
            return (
              <Card key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 11,
                    backgroundColor: palette.p50,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={20} color={palette.p600} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', letterSpacing: -0.2 }}>{x.t}</Text>
                  <Text style={{ fontSize: 12, color: T.ink50, marginTop: 2 }}>{x.s}</Text>
                </View>
                <Text style={{ fontSize: 11, color: T.ink50 }}>0{i + 1}</Text>
              </Card>
            );
          })}
        </View>

        <View style={{ marginTop: 22, flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          <Icons.lock size={14} color={T.ink50} />
          <Text style={{ fontSize: 12, color: T.ink50, flex: 1 }}>
            Submissions are encrypted and shared only with BricVest's compliance team.
          </Text>
        </View>

        <View style={{ marginTop: 22 }}>
          <Btn onPress={() => router.push('/kyb/company')}>Start verification</Btn>
        </View>
      </View>
    </Screen>
  );
}
