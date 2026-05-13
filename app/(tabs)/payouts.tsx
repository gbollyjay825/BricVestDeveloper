import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { DevHeader } from '../../components/DevHeader';
import { Card } from '../../components/Card';
import { Display, Eyebrow } from '../../components/Text';
import { StatusBadge } from '../../components/StatusBadge';
import { StatCard } from '../../components/StatCard';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { fmt } from '../../lib/format';
import { DISTRIBUTIONS } from '../../lib/mockData';
import { T } from '../../theme/tokens';

function PayoutRow({ d, onPress }: { d: any; onPress: () => void }) {
  return (
    <Card pad={14}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: '700', fontSize: 14, letterSpacing: -0.2 }}>{d.property}</Text>
          <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>
            {d.period} · scheduled {d.date}
          </Text>
        </View>
        <StatusBadge status={d.status} />
      </View>
      <View
        style={{
          flexDirection: 'row',
          gap: 14,
          marginTop: 12,
          paddingTop: 12,
          borderTopWidth: 1,
          borderTopColor: T.hairline,
          borderStyle: 'dashed',
        }}
      >
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>Total</Text>
          <Text style={{ fontWeight: '700', fontSize: 16, marginTop: 2 }}>{fmt.ngnShort(d.amount)}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>Per sqm</Text>
          <Text style={{ fontWeight: '700', fontSize: 16, marginTop: 2 }}>₦{(d.perSqmNgn / 1000).toFixed(1)}K</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>Investors</Text>
          <Text style={{ fontWeight: '700', fontSize: 16, marginTop: 2 }}>{d.investors}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
        {d.status === 'docs_required' ? (
          <Btn size="sm" full={false} icon={<Icons.upload size={14} color="#fff" />}>
            Upload rent roll
          </Btn>
        ) : (
          <Btn size="sm" variant="secondary" full={false} onPress={onPress}>
            View detail
          </Btn>
        )}
        {d.evidence ? (
          <Btn size="sm" variant="secondary" full={false} icon={<Icons.doc size={14} color={T.ink} />}>
            Evidence
          </Btn>
        ) : null}
      </View>
    </Card>
  );
}

export default function Payouts() {
  const router = useRouter();
  const due = DISTRIBUTIONS.filter((d) => d.status === 'approved' || d.status === 'processing' || d.status === 'docs_required');
  const past = DISTRIBUTIONS.filter((d) => d.status === 'completed');
  const totalDue = due.reduce((a, d) => a + d.amount, 0);

  return (
    <Screen tab="payouts">
      <View style={{ paddingTop: 8 }}>
        <DevHeader unread={3} />
      </View>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 }}>
        <Display size={28}>Distributions</Display>
        <Text style={{ color: T.ink50, fontSize: 13, marginTop: 4 }}>Rental & yield payments to investors</Text>

        <Card pad={20} style={{ marginTop: 16, backgroundColor: T.ink, borderColor: 'transparent' }}>
          <Eyebrow color="rgba(255,255,255,0.5)">Distributing this period</Eyebrow>
          <Display size={36} color="#fff" style={{ marginTop: 6 }}>
            {fmt.ngnShort(totalDue)}
          </Display>
          <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 6 }}>
            H1 2026 · across 3 properties · 1,241 investors
          </Text>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
            <Btn size="sm" variant="ghostDark" full={false} icon={<Icons.upload size={14} color="#fff" />}>
              Upload rent roll
            </Btn>
            <Btn size="sm" variant="ghostDark" full={false}>
              View schedule
            </Btn>
          </View>
        </Card>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
          <StatCard
            label="Approved"
            value="₦882.9M"
            sub="Lekki Waterfront"
            icon={<Icons.check size={16} color={T.success} stroke={2.5} />}
            color={T.success}
          />
          <StatCard label="Processing" value="₦1.21B" sub="Ikoyi Tower 88" icon={<Icons.bolt size={16} color={T.ink} />} />
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Active distributions · H1 2026</Eyebrow>
        <View style={{ gap: 8 }}>
          {due.map((d) => (
            <PayoutRow key={d.id} d={d} onPress={() => router.push('/payouts/detail')} />
          ))}
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>History</Eyebrow>
        <Card pad={0} style={{ overflow: 'hidden' }}>
          {past.map((d, i, arr) => (
            <View
              key={d.id}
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
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  backgroundColor: T.successBg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icons.check size={16} color={T.success} stroke={2.5} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '700', fontSize: 13, letterSpacing: -0.2 }}>{d.property}</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>
                  {d.period} · {d.investors} investors · paid {d.date}
                </Text>
              </View>
              <Text style={{ fontWeight: '700', fontSize: 14 }}>{fmt.ngnShort(d.amount)}</Text>
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
