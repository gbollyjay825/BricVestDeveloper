import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Rect, Circle, Text as SvgText } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { DevHeader } from '../../components/DevHeader';
import { Card } from '../../components/Card';
import { Display, Eyebrow } from '../../components/Text';
import { Tabs } from '../../components/Tabs';
import { Progress } from '../../components/Progress';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { fmt } from '../../lib/format';
import { DEV_PROJECTS } from '../../lib/mockData';
import { T, palette } from '../../theme/tokens';

const inflow = [12, 18, 24, 21, 28, 32, 38, 42, 35, 46, 52, 48, 58];

const ccy = [
  { l: 'NGN · Local', pct: 64, color: palette.p500 },
  { l: 'USD · US/CA', pct: 22, color: '#A78BFA' },
  { l: 'GBP · UK', pct: 14, color: '#5EEAD4' },
];

function Donut({ data, size = 92 }: { data: { pct: number; color: string }[]; size?: number }) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F3F1ED" strokeWidth="14" />
      {data.map((d, i) => {
        const len = (d.pct / 100) * c;
        const el = (
          <Circle
            key={i}
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={d.color}
            strokeWidth="14"
            strokeDasharray={`${len} ${c}`}
            strokeDashoffset={-offset}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        );
        offset += len;
        return el;
      })}
      <SvgText x={size / 2} y={size / 2 + 5} textAnchor="middle" fontWeight="800" fontSize="16">
        100%
      </SvgText>
    </Svg>
  );
}

export default function Funding() {
  return (
    <Screen tab="funding">
      <View style={{ paddingTop: 8 }}>
        <DevHeader unread={3} />
      </View>
      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 }}>
        <Display size={28}>Funding</Display>
        <Text style={{ color: T.ink50, fontSize: 13, marginTop: 4 }}>All projects · all time</Text>

        <Card pad={16} style={{ marginTop: 16 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <View>
              <Eyebrow>Inflow · last 90 days</Eyebrow>
              <Display size={26} style={{ marginTop: 6 }}>
                {fmt.ngnShort(4_310_000_000)}
              </Display>
            </View>
            <View style={{ width: 160 }}>
              <Tabs
                items={[
                  { id: '90', label: '90d' },
                  { id: '12', label: '12m' },
                  { id: 'all', label: 'All' },
                ]}
                value="90"
              />
            </View>
          </View>
          <View style={{ marginTop: 14, height: 120 }}>
            <Svg width="100%" height={120} viewBox="0 0 320 120" preserveAspectRatio="none">
              {inflow.map((v, i) => {
                const w = 320 / inflow.length;
                const h = (v / 60) * 100;
                return (
                  <Rect
                    key={i}
                    x={i * w + 2}
                    y={120 - h - 8}
                    width={w - 4}
                    height={h}
                    rx={2}
                    fill={i === inflow.length - 1 ? palette.p500 : palette.p200}
                  />
                );
              })}
            </Svg>
          </View>
        </Card>

        <Card pad={16} style={{ marginTop: 12 }}>
          <Eyebrow>Currency breakdown</Eyebrow>
          <View style={{ flexDirection: 'row', gap: 14, marginTop: 14, alignItems: 'center' }}>
            <Donut data={ccy} />
            <View style={{ flex: 1, gap: 8 }}>
              {ccy.map((c, i) => (
                <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: c.color }} />
                  <Text style={{ flex: 1, color: T.ink70, fontSize: 12 }}>{c.l}</Text>
                  <Text style={{ fontWeight: '700', fontSize: 12 }}>{c.pct}%</Text>
                </View>
              ))}
            </View>
          </View>
        </Card>

        <Eyebrow style={{ marginTop: 18, marginBottom: 10 }}>Pipeline by property</Eyebrow>
        <View style={{ gap: 8 }}>
          {DEV_PROJECTS.filter((p) => p.raisedNgn > 0).map((p) => {
            const pct = (p.raisedNgn / p.targetNgn) * 100;
            return (
              <Card key={p.id} pad={12}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <Text style={{ fontWeight: '700', fontSize: 13, letterSpacing: -0.2 }}>{p.title}</Text>
                  <Text style={{ fontSize: 12, fontWeight: '700' }}>{pct.toFixed(0)}%</Text>
                </View>
                <View style={{ marginTop: 6 }}>
                  <Progress value={pct} h={4} />
                </View>
                <View style={{ flexDirection: 'row', gap: 10, marginTop: 6 }}>
                  <Text style={{ fontSize: 11, color: T.ink50 }}>{fmt.ngnShort(p.raisedNgn)} raised</Text>
                  <Text style={{ fontSize: 11, color: T.ink50 }}>·</Text>
                  <Text style={{ fontSize: 11, color: T.ink50 }}>{p.investors} investors</Text>
                </View>
              </Card>
            );
          })}
        </View>

        <Btn variant="secondary" size="sm" icon={<Icons.download size={16} color={T.ink} />} style={{ marginTop: 14 }}>
          Export CSV
        </Btn>
      </View>
    </Screen>
  );
}
