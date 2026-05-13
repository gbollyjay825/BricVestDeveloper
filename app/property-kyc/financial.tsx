import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Input, Picker, StepBar } from '../../components/Form';
import { Btn } from '../../components/Btn';
import { DocRow } from '../../components/DocRow';
import { T, palette } from '../../theme/tokens';

export default function PropertyKycFinancial() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Financial model" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <StepBar current={4} total={6} />
        <Display size={24} style={{ marginTop: 18 }}>
          Numbers investors will see
        </Display>

        <View style={{ marginTop: 18, gap: 14 }}>
          <Input label="Target Raise (NGN)" value="₦ 12,000,000,000" mono />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Input label="Total Sqm For Sale" value="4,200" mono />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="Price per Sqm" value="₦ 2,857,142" mono />
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Input label="Minimum Ticket" value="1 sqm · ₦2.86M" mono />
            </View>
            <View style={{ flex: 1 }}>
              <Picker label="Funding Window" value="120 days" />
            </View>
          </View>
        </View>

        <Card pad={16} style={{ marginTop: 22, backgroundColor: palette.p50, borderColor: 'transparent' }}>
          <Eyebrow>Projected investor return · per sqm</Eyebrow>
          <View style={{ marginTop: 12, flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>
                Capital growth
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
                <Text style={{ fontWeight: '700', fontSize: 22 }}>+ 14.2%</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginLeft: 4 }}>/yr</Text>
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>
                Rental yield
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
                <Text style={{ fontWeight: '700', fontSize: 22 }}>5.8%</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginLeft: 4 }}>/yr</Text>
              </View>
            </View>
          </View>
          <Text style={{ fontSize: 11, color: T.ink50, marginTop: 12, lineHeight: 16 }}>
            Based on Knight Frank comparables and your 5-year revenue model. BricVest will publish a "Projection
            methodology" panel on the listing.
          </Text>
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Supporting workbooks</Eyebrow>
        <View style={{ marginTop: 12 }}>
          <DocRow name="5-year P&L model (XLSX)" status="verified" size="2.4 MB" date="14 Mar 2026" />
          <DocRow name="Comparable rentals workbook" status="verified" size="1.8 MB" date="14 Mar 2026" />
          <DocRow name="Sensitivity analysis" status="pending" size="—" date="Recommended" />
        </View>

        <Btn style={{ marginTop: 22 }} onPress={() => router.push('/property-kyc/escrow')}>
          Save & continue · Escrow
        </Btn>
      </View>
    </Screen>
  );
}
