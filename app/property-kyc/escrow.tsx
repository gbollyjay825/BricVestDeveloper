import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Pill } from '../../components/Pill';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { StepBar } from '../../components/Form';
import { T, palette } from '../../theme/tokens';

const milestones = [
  { l: 'On 100% funding closure', pct: 25, n: 'Project kickoff & site mobilisation' },
  { l: 'Foundation complete + verified', pct: 25, n: 'Pile cap, raft foundation' },
  { l: 'Superstructure at 50%', pct: 25, n: 'Floors 1-8 cast' },
  { l: 'Practical completion certified', pct: 25, n: 'PC + handover' },
];

export default function PropertyKycEscrow() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Escrow setup" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <StepBar current={5} total={6} />
        <Display size={24} style={{ marginTop: 18 }}>
          Where the capital sits
        </Display>
        <Text style={{ color: T.ink50, fontSize: 13, marginTop: 6 }}>
          Funds are held by an SEC-licensed custodian and released milestone-by-milestone after BricVest verification.
        </Text>

        <Card pad={16} style={{ marginTop: 18, backgroundColor: T.ink, borderColor: 'transparent' }}>
          <Eyebrow color="rgba(255,255,255,0.5)">Escrow custodian</Eyebrow>
          <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View>
              <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>Paystack Custodial</Text>
              <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>
                SEC-licensed · CBN reg 0824
              </Text>
            </View>
            <Pill tone="brand">Recommended</Pill>
          </View>
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Milestone release schedule</Eyebrow>
        <Card pad={0} style={{ marginTop: 12 }}>
          {milestones.map((m, i, arr) => (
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
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  backgroundColor: palette.p50,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ color: palette.p600, fontSize: 12, fontWeight: '700' }}>{i + 1}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 13 }}>{m.l}</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>{m.n}</Text>
              </View>
              <Text style={{ fontWeight: '700', fontSize: 16 }}>{m.pct}%</Text>
            </View>
          ))}
        </Card>

        <View style={{ flexDirection: 'row', gap: 8, marginTop: 14, alignItems: 'center' }}>
          <Icons.shield size={14} color={palette.p600} />
          <Text style={{ fontSize: 12, color: T.ink50, flex: 1 }}>
            You can customise the schedule until the listing goes live.
          </Text>
        </View>

        <Btn style={{ marginTop: 22 }} onPress={() => router.push('/property-kyc/status')}>
          Save & submit for review
        </Btn>
      </View>
    </Screen>
  );
}
