import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { DevHeader } from '../../components/DevHeader';
import { Card } from '../../components/Card';
import { Display, Eyebrow } from '../../components/Text';
import { Spark } from '../../components/Spark';
import { Icons } from '../../components/Icons';
import { ImgBox } from '../../components/ImgBox';
import { Pill } from '../../components/Pill';
import { StatusBadge } from '../../components/StatusBadge';
import { FundingMeter } from '../../components/FundingMeter';
import { Btn } from '../../components/Btn';
import { fmt } from '../../lib/format';
import { DEV_PROFILE, DEV_PROJECTS } from '../../lib/mockData';
import { T, palette } from '../../theme/tokens';

const pending = [
  'Upload 2025 audited accounts before 31 May',
  'Respond to compliance: Oniru Pavilion Block C',
  'Approve H1 2026 distribution evidence (3 properties)',
];

export default function Home() {
  const router = useRouter();
  const live = DEV_PROJECTS.filter((p) => p.status === 'live' || p.status === 'funded');

  return (
    <Screen tab="home">
      <View style={{ paddingTop: 8 }}>
        <DevHeader unread={3} />
      </View>

      <View style={{ paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 }}>
        <Card pad={20} style={{ backgroundColor: T.ink, borderColor: 'transparent' }}>
          <Eyebrow color="rgba(255,255,255,0.5)">Total capital raised</Eyebrow>
          <Display size={42} color="#fff" style={{ marginTop: 6 }}>
            {fmt.ngnShort(DEV_PROFILE.totalRaised)}
          </Display>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'baseline', marginTop: 6 }}>
            <Text style={{ color: '#5EEAD4', fontWeight: '700', fontSize: 13 }}>+ ₦4.31B</Text>
            <Text style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13 }}>last 90 days</Text>
          </View>
          <View style={{ marginTop: 14 }}>
            <Spark data={[18, 22, 26, 30, 33, 34, 36, 38.4]} w={260} h={36} color="#A78BFA" fill="#A78BFA" />
          </View>
          <View
            style={{
              flexDirection: 'row',
              gap: 12,
              marginTop: 14,
              paddingTop: 14,
              borderTopWidth: 1,
              borderTopColor: 'rgba(255,255,255,0.1)',
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: 1, textTransform: 'uppercase' }}>
                Investors
              </Text>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 18, marginTop: 2 }}>
                {DEV_PROFILE.totalInvestors.toLocaleString()}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: 1, textTransform: 'uppercase' }}>
                Active
              </Text>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 18, marginTop: 2 }}>{DEV_PROFILE.active}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: 1, textTransform: 'uppercase' }}>
                Paid out
              </Text>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 18, marginTop: 2 }}>
                {fmt.ngnShort(DEV_PROFILE.distributionsPaid)}
              </Text>
            </View>
          </View>
        </Card>

        <Card style={{ marginTop: 14, backgroundColor: T.warnBg, borderColor: '#FCD34D' }} pad={14}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
            <Icons.warning size={20} color={T.warn} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 13, color: '#78350F' }}>3 actions need your attention</Text>
              <View style={{ marginTop: 8, gap: 6 }}>
                {pending.map((p, i) => (
                  <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <View style={{ width: 4, height: 4, backgroundColor: '#78350F', borderRadius: 999 }} />
                    <Text style={{ fontSize: 12, color: '#78350F', flex: 1 }}>{p}</Text>
                  </View>
                ))}
              </View>
            </View>
            <Icons.chevR size={18} color="#78350F" />
          </View>
        </Card>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginTop: 22,
            marginBottom: 10,
          }}
        >
          <Eyebrow>Active properties</Eyebrow>
          <Pressable onPress={() => router.push('/(tabs)/properties')}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: palette.p600 }}>See all →</Text>
          </Pressable>
        </View>

        <View style={{ gap: 10 }}>
          {live.slice(0, 3).map((p) => (
            <Pressable key={p.id} onPress={() => router.push('/properties/detail')}>
              <Card pad={14}>
                <View style={{ flexDirection: 'row', gap: 12 }}>
                  <ImgBox src={p.img} h={68} r={12} style={{ width: 80 }} />
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <Text style={{ fontWeight: '700', fontSize: 14, letterSpacing: -0.2, flex: 1 }}>{p.title}</Text>
                      <StatusBadge status={p.status} />
                    </View>
                    <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>{p.location}</Text>
                    <View style={{ marginTop: 8 }}>
                      <FundingMeter
                        raised={p.raisedNgn}
                        target={p.targetNgn}
                        investors={p.investors}
                        daysLeft={p.daysToClose}
                      />
                    </View>
                  </View>
                </View>
              </Card>
            </Pressable>
          ))}
        </View>

        <View
          style={{
            marginTop: 22,
            marginBottom: 10,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'baseline',
          }}
        >
          <Eyebrow>Construction · latest</Eyebrow>
          <Pressable onPress={() => router.push('/properties/milestone')}>
            <Text style={{ fontSize: 12, fontWeight: '600', color: palette.p600 }}>Update →</Text>
          </Pressable>
        </View>
        <Card pad={14}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, color: T.ink50, textTransform: 'uppercase', letterSpacing: 1 }}>
                Lekki Waterfront · M4
              </Text>
              <Text style={{ fontWeight: '700', fontSize: 15, marginTop: 4, letterSpacing: -0.2 }}>
                Superstructure · floors 1–8
              </Text>
              <Text style={{ fontSize: 12, color: T.ink50, marginTop: 4 }}>Casting floor 6 · on schedule</Text>
            </View>
            <Pill tone="brand">60% done</Pill>
          </View>
          <View style={{ flexDirection: 'row', gap: 6, marginTop: 12 }}>
            {[
              'https://images.unsplash.com/photo-1503387762-592017824000?w=160&q=60',
              'https://images.unsplash.com/photo-1541971297-44ad96a9d04e?w=160&q=60',
              'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=160&q=60',
              'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=160&q=60',
            ].map((src, i) => (
              <View key={i} style={{ flex: 1 }}>
                <ImgBox src={src} h={48} r={8} />
              </View>
            ))}
          </View>
          <Btn variant="secondary" size="sm" icon={<Icons.camera size={16} color={T.ink} />} style={{ marginTop: 12 }}>
            Add photo evidence
          </Btn>
        </Card>
      </View>
    </Screen>
  );
}
