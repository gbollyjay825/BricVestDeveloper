import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Btn } from '../../components/Btn';
import { Avatar } from '../../components/Avatar';
import { StatusBadge } from '../../components/StatusBadge';
import { DocRow } from '../../components/DocRow';
import { fmt } from '../../lib/format';
import { DISTRIBUTIONS, DEV_INVESTORS } from '../../lib/mockData';
import { T, palette } from '../../theme/tokens';

const rows = [
  { l: 'Gross rental collected', v: '₦1,124,000,000' },
  { l: 'Property management fee · 6%', v: '− ₦67,440,000' },
  { l: 'Maintenance reserve · 4%', v: '− ₦44,960,000' },
  { l: 'BricVest platform fee · 1.5%', v: '− ₦16,860,000' },
  { l: 'WHT · 10%', v: '− ₦112,400,000' },
];

export default function PayoutDetail() {
  const d = DISTRIBUTIONS[0];
  return (
    <Screen>
      <PageHeader title="Distribution" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Eyebrow>
          {d.period} · {d.property}
        </Eyebrow>
        <Display size={36} style={{ marginTop: 4 }}>
          {fmt.ngn(d.amount)}
        </Display>
        <View style={{ marginTop: 6 }}>
          <StatusBadge status={d.status} />
        </View>

        <Card pad={0} style={{ marginTop: 22 }}>
          {rows.map((r, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                padding: 16,
                borderBottomWidth: 1,
                borderBottomColor: T.hairline,
              }}
            >
              <Text style={{ fontSize: 13, color: T.ink70 }}>{r.l}</Text>
              <Text style={{ fontWeight: '600', color: T.ink }}>{r.v}</Text>
            </View>
          ))}
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 16,
              backgroundColor: palette.p50,
            }}
          >
            <Text style={{ fontSize: 13, color: T.ink70, fontWeight: '700' }}>Net distributable</Text>
            <Text style={{ fontWeight: '700', color: palette.p700 }}>{fmt.ngn(d.amount)}</Text>
          </View>
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Investor breakdown · top 5</Eyebrow>
        <Card pad={0} style={{ marginTop: 12 }}>
          {DEV_INVESTORS.slice(0, 5).map((iv, i, arr) => (
            <View
              key={iv.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 14,
                borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                borderBottomColor: T.hairline,
              }}
            >
              <Avatar name={iv.initials} size={32} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '700', fontSize: 13 }}>{iv.initials}</Text>
                <Text style={{ fontSize: 11, color: T.ink50 }}>{iv.sqm} sqm</Text>
              </View>
              <Text style={{ fontWeight: '700', fontSize: 13 }}>{fmt.ngnShort(iv.sqm * d.perSqmNgn)}</Text>
            </View>
          ))}
          <View style={{ padding: 14 }}>
            <Text style={{ fontSize: 12, color: palette.p600, fontWeight: '700', textAlign: 'center' }}>
              View all 287 investors →
            </Text>
          </View>
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Evidence</Eyebrow>
        <Card pad={0} style={{ marginTop: 12 }}>
          <View style={{ paddingHorizontal: 16 }}>
            <DocRow name="Rent roll H1 2026 (PDF)" status="verified" size="3.8 MB" date="Uploaded 12 May" />
            <DocRow name="Bank statement · escrow" status="verified" size="1.2 MB" date="Uploaded 12 May" />
            <DocRow name="Tenant ledger" status="verified" size="0.9 MB" date="Uploaded 12 May" />
          </View>
        </Card>

        <Btn style={{ marginTop: 22 }}>Approve & release</Btn>
        <Text style={{ textAlign: 'center', marginTop: 14, fontSize: 11, color: T.ink50 }}>
          Funds will be credited to investor wallets within 2 business days of approval.
        </Text>
      </View>
    </Screen>
  );
}
