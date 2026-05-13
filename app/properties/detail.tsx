import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { ImgBox } from '../../components/ImgBox';
import { Display, Eyebrow } from '../../components/Text';
import { Tabs } from '../../components/Tabs';
import { Card } from '../../components/Card';
import { Pill } from '../../components/Pill';
import { Progress } from '../../components/Progress';
import { Spark } from '../../components/Spark';
import { StatusBadge } from '../../components/StatusBadge';
import { Icons } from '../../components/Icons';
import { fmt } from '../../lib/format';
import { DEV_PROJECTS, MILESTONES } from '../../lib/mockData';
import { T, palette } from '../../theme/tokens';

function ActionCard({ icon, title, sub }: { icon: React.ReactNode; title: string; sub: string }) {
  return (
    <Card pad={14} style={{ flex: 1, gap: 6 }}>
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 9,
          backgroundColor: palette.p50,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </View>
      <Text style={{ fontSize: 13, fontWeight: '700', marginTop: 4, letterSpacing: -0.2 }}>{title}</Text>
      <Text style={{ fontSize: 11, color: T.ink50 }}>{sub}</Text>
    </Card>
  );
}

function MilestoneRow({ m, last }: { m: any; last: boolean }) {
  const colorMap: Record<string, { dot: string; text: string; ring: string }> = {
    complete: { dot: T.success, text: T.ink, ring: T.success },
    in_progress: { dot: palette.p500, text: T.ink, ring: palette.p500 },
    scheduled: { dot: '#fff', text: T.ink50, ring: T.hairline },
  };
  const c = colorMap[m.status];
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 14,
        padding: 16,
        paddingHorizontal: 16,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: T.hairline,
      }}
    >
      <View style={{ width: 14, alignItems: 'center' }}>
        <View
          style={{
            width: 14,
            height: 14,
            borderRadius: 999,
            backgroundColor: c.dot,
            borderWidth: 2,
            borderColor: c.ring,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {m.status === 'complete' && (
            <Svg width={10} height={10} viewBox="0 0 10 10">
              <Path d="M2 5l2 2 4-4" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          )}
        </View>
        {!last && (
          <View style={{ width: 2, flex: 1, marginTop: 4, backgroundColor: m.status === 'complete' ? T.success : T.hairline }} />
        )}
      </View>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
          <Text style={{ fontWeight: '700', fontSize: 14, color: c.text, letterSpacing: -0.2, flex: 1 }}>{m.title}</Text>
          <Text style={{ fontSize: 11, color: T.ink50 }}>{m.date}</Text>
        </View>
        <Text style={{ fontSize: 12, color: T.ink50, marginTop: 4, lineHeight: 18 }}>{m.desc}</Text>
        <View style={{ flexDirection: 'row', gap: 8, marginTop: 8, alignItems: 'center' }}>
          <StatusBadge status={m.status} />
          {m.photos > 0 && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Icons.camera size={12} color={T.ink50} />
              <Text style={{ fontSize: 11, color: T.ink50 }}>{m.photos} photos</Text>
            </View>
          )}
          {m.verified && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Icons.check size={12} color={T.success} stroke={2.5} />
              <Text style={{ fontSize: 11, color: T.success, fontWeight: '600' }}>BricVest verified</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

export default function PropertyDetail() {
  const p = DEV_PROJECTS[0];
  const ms = MILESTONES['lkw-01'];
  return (
    <Screen noPad>
      <View style={{ position: 'absolute', top: 8, left: 0, right: 0, zIndex: 10 }}>
        <PageHeader title="" right={<Icons.more size={18} color="#fff" />} />
      </View>
      <ImgBox src={p.img} h={240} r={0} />
      <View style={{ paddingHorizontal: 18, paddingTop: 16, paddingBottom: 40 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Pill tone="brand">{p.code}</Pill>
          <Pill tone="neutral">{p.type}</Pill>
          <StatusBadge status={p.status} />
        </View>
        <Display size={26} style={{ marginTop: 10 }}>
          {p.title}
        </Display>
        <Text style={{ color: T.ink50, fontSize: 13, marginTop: 4 }}>{p.location}</Text>

        <View style={{ marginTop: 14 }}>
          <Tabs
            items={[
              { id: 'overview', label: 'Overview' },
              { id: 'funding', label: 'Funding' },
              { id: 'build', label: 'Build' },
              { id: 'docs', label: 'Docs' },
            ]}
            value="funding"
          />
        </View>

        <Card pad={16} style={{ marginTop: 14 }}>
          <Eyebrow>Funding progress</Eyebrow>
          <Display size={24} style={{ marginTop: 6 }}>
            {fmt.ngn(p.raisedNgn)}
          </Display>
          <Text style={{ fontSize: 13, color: T.ink50, marginTop: 2 }}>raised of {fmt.ngn(p.targetNgn)} target</Text>
          <View style={{ marginTop: 12 }}>
            <Progress value={(p.raisedNgn / p.targetNgn) * 100} h={8} />
          </View>
          <View
            style={{
              flexDirection: 'row',
              gap: 12,
              marginTop: 14,
              paddingTop: 14,
              borderTopWidth: 1,
              borderTopColor: T.hairline,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: T.ink50 }}>Investors</Text>
              <Text style={{ fontWeight: '700', fontSize: 18, marginTop: 2 }}>{p.investors}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: T.ink50 }}>Sqm sold</Text>
              <Text style={{ fontWeight: '700', fontSize: 18, marginTop: 2 }}>
                {p.soldSqm.toLocaleString()} / {p.areaSqm.toLocaleString()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: T.ink50 }}>Days left</Text>
              <Text style={{ fontWeight: '700', fontSize: 18, marginTop: 2 }}>{p.daysToClose}</Text>
            </View>
          </View>
        </Card>

        <Card pad={14} style={{ marginTop: 12 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Eyebrow>Inflow · last 7 days</Eyebrow>
            <Text style={{ fontSize: 12, fontWeight: '700', color: T.success }}>+ ₦182.4M</Text>
          </View>
          <View style={{ marginTop: 10 }}>
            <Spark data={[12, 18, 24, 21, 28, 32, 38]} w={280} h={36} color={palette.p500} fill={palette.p500} />
          </View>
        </Card>

        <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
          <ActionCard icon={<Icons.user size={18} color={palette.p600} />} title="Investors" sub={`${p.investors} on cap table`} />
          <ActionCard icon={<Icons.camera size={18} color={palette.p600} />} title="Add milestone" sub="Floor 6 due" />
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
          <ActionCard icon={<Icons.coin size={18} color={palette.p600} />} title="Request release" sub="₦612M available" />
          <ActionCard icon={<Icons.doc size={18} color={palette.p600} />} title="Documents" sub="14 files" />
        </View>

        <Eyebrow style={{ marginTop: 22, marginBottom: 10 }}>Construction timeline</Eyebrow>
        <Card pad={0}>
          {ms.slice(0, 4).map((m, i, arr) => (
            <MilestoneRow key={m.id} m={m} last={i === arr.length - 1} />
          ))}
        </Card>
      </View>
    </Screen>
  );
}
