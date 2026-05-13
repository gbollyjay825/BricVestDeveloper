import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Pill } from '../../components/Pill';
import { Btn } from '../../components/Btn';
import { StepBar } from '../../components/Form';
import { T, palette } from '../../theme/tokens';

const comparables = [
  { l: 'Plot 21, Banana Island', size: '4,800 sqm', price: '₦14.2B', src: 'Sale · Jan 2026' },
  { l: 'Cherry Court, Ikoyi', size: '3,600 sqm', price: '₦11.8B', src: 'Sale · Sep 2025' },
  { l: 'Plot 02, Banana Island', size: '5,100 sqm', price: '₦15.6B', src: 'Sale · Jun 2025' },
];

export default function PropertyKycSurvey() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Survey & valuation" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <StepBar current={2} total={6} />
        <Display size={24} style={{ marginTop: 18 }}>
          Independent valuation
        </Display>
        <Text style={{ color: T.ink50, fontSize: 13, marginTop: 6 }}>
          Valuation must be from an{' '}
          <Text style={{ color: T.ink, fontWeight: '700' }}>NIESV-registered</Text> firm, dated within 12 months.
        </Text>

        <Card pad={16} style={{ marginTop: 18, backgroundColor: palette.p50, borderColor: 'transparent' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Eyebrow>Latest valuation</Eyebrow>
            <Pill tone="success">NIESV verified</Pill>
          </View>
          <Display size={24} style={{ marginTop: 8 }}>
            ₦ 12,840,000,000
          </Display>
          <Text style={{ fontSize: 12, color: T.ink50, marginTop: 4 }}>by Knight Frank Nigeria · 14 Mar 2026</Text>
          <View
            style={{
              marginTop: 12,
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: palette.p300,
              borderStyle: 'dashed',
              flexDirection: 'row',
              gap: 14,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>Per sqm</Text>
              <Text style={{ fontWeight: '700', marginTop: 2 }}>₦3,057,143</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>Method</Text>
              <Text style={{ fontWeight: '700', marginTop: 2 }}>Comparable sales</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>
                Valid until
              </Text>
              <Text style={{ fontWeight: '700', marginTop: 2 }}>Mar 2027</Text>
            </View>
          </View>
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Comparable sales (last 18 months)</Eyebrow>
        <View style={{ marginTop: 12, gap: 8 }}>
          {comparables.map((x, i) => (
            <Card key={i} pad={12} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '600', fontSize: 13 }}>{x.l}</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>
                  {x.size} · {x.src}
                </Text>
              </View>
              <Text style={{ fontWeight: '700' }}>{x.price}</Text>
            </Card>
          ))}
        </View>

        <Btn style={{ marginTop: 22 }} onPress={() => router.push('/property-kyc/plan')}>
          Save & continue · Building plan
        </Btn>
      </View>
    </Screen>
  );
}
