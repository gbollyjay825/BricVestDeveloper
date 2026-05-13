import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../components/Screen';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Display, Eyebrow } from '../components/Text';
import { Tabs } from '../components/Tabs';
import { Spark } from '../components/Spark';
import { Progress } from '../components/Progress';
import { StatCard } from '../components/StatCard';
import { Icons } from '../components/Icons';
import { T, palette } from '../theme/tokens';

const geo = [
  { l: 'Lagos', pct: 38 },
  { l: 'Abuja FCT', pct: 14 },
  { l: 'London UK', pct: 12 },
  { l: 'Houston US', pct: 9 },
  { l: 'Dubai AE', pct: 8 },
  { l: 'Other', pct: 19 },
];

const bars = [
  { l: 'Lekki Waterfront', d: 92, w: 76 },
  { l: 'Ikoyi Tower 88', d: 41, w: 34 },
  { l: 'Maitama Court', d: 84, w: 70 },
  { l: 'Ajah Garden City', d: 122, w: 100 },
  { l: 'Victoria Mews', d: 58, w: 48 },
];

export default function Analytics() {
  return (
    <Screen>
      <PageHeader title="Analytics" right={<Icons.calendar size={18} color={T.ink} />} />
      <View style={{ paddingHorizontal: 16, paddingBottom: 40 }}>
        <Tabs
          items={[
            { id: 'all', label: 'All' },
            { id: 'lkw', label: 'Lekki' },
            { id: 'ikt', label: 'Ikoyi' },
            { id: 'cpd', label: 'Ajah' },
          ]}
          value="all"
        />

        <Card pad={16} style={{ marginTop: 14 }}>
          <Eyebrow>Avg. investment size</Eyebrow>
          <Display size={28} style={{ marginTop: 6 }}>
            ₦14.8M
          </Display>
          <Text style={{ fontSize: 12, color: T.success, fontWeight: '600', marginTop: 4 }}>+ 12.4% vs Q1</Text>
          <View style={{ marginTop: 12 }}>
            <Spark data={[8.2, 9.4, 10.8, 11.2, 12.4, 12.9, 13.6, 14.1, 14.8]} w={280} h={50} color={palette.p500} fill={palette.p500} />
          </View>
        </Card>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
          <StatCard label="Days to close" value="68" sub="avg · Lagos projects" icon={<Icons.calendar size={16} color={palette.p500} />} />
          <StatCard label="Diaspora split" value="36%" sub="of total inflow" delta="+ 4pt" icon={<Icons.globe size={16} color={palette.p500} />} />
        </View>

        <Card pad={16} style={{ marginTop: 12 }}>
          <Eyebrow>Investors by geography</Eyebrow>
          <View style={{ marginTop: 12, gap: 10 }}>
            {geo.map((g, i) => (
              <View key={i}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Text style={{ color: T.ink70, fontWeight: '600', fontSize: 12 }}>{g.l}</Text>
                  <Text style={{ color: T.ink50, fontSize: 12 }}>{g.pct}%</Text>
                </View>
                <Progress value={g.pct} h={4} />
              </View>
            ))}
          </View>
        </Card>

        <Card pad={16} style={{ marginTop: 12 }}>
          <Eyebrow>Funding to completion · days</Eyebrow>
          <View style={{ marginTop: 14 }}>
            {bars.map((b, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <Text style={{ width: 110, fontSize: 12, color: T.ink70 }}>{b.l}</Text>
                <View style={{ flex: 1, height: 18, backgroundColor: '#F3F1ED', borderRadius: 4, overflow: 'hidden' }}>
                  <View style={{ width: `${b.w}%`, height: '100%', backgroundColor: palette.p500 }} />
                </View>
                <Text style={{ width: 36, fontSize: 12, textAlign: 'right', fontWeight: '700' }}>{b.d}</Text>
              </View>
            ))}
          </View>
        </Card>
      </View>
    </Screen>
  );
}
