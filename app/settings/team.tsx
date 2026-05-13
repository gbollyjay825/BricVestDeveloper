import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Card } from '../../components/Card';
import { Eyebrow } from '../../components/Text';
import { Pill } from '../../components/Pill';
import { Avatar } from '../../components/Avatar';
import { Icons } from '../../components/Icons';
import { T, palette } from '../../theme/tokens';

const team = [
  { n: 'Tunde Aluko', r: 'Admin · Owner', e: 'tunde@aldgate.ng', init: 'TA', tone: 'inkSolid' as const },
  { n: 'Folake Adebayo', r: 'Admin', e: 'folake@aldgate.ng', init: 'FA', tone: 'inkSolid' as const },
  { n: 'Chidi Okwuosa', r: 'Property manager', e: 'chidi@aldgate.ng', init: 'CO', tone: 'brand' as const },
  { n: 'Adaobi Mba', r: 'Finance', e: 'adaobi@aldgate.ng', init: 'AM', tone: 'brand' as const },
];

const perms = [
  { l: 'Create / list properties', a: 'Admin only' },
  { l: 'Upload milestone evidence', a: 'Property manager+' },
  { l: 'Approve distributions', a: 'Finance + Admin' },
  { l: 'View investor identities', a: 'Admin only' },
];

export default function Team() {
  return (
    <Screen>
      <PageHeader title="Team" right={<Icons.plus size={18} color={T.ink} />} />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Card pad={14} style={{ backgroundColor: palette.p50, borderColor: 'transparent' }}>
          <Text style={{ fontSize: 12, color: T.ink70 }}>
            <Text style={{ color: palette.p700, fontWeight: '700' }}>4 of 8</Text> seats used. Add up to 4 more on the
            Pro plan.
          </Text>
        </Card>

        <View style={{ marginTop: 18, gap: 8 }}>
          {team.map((t) => (
            <Card key={t.e} pad={12} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Avatar name={t.init} size={42} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '700', fontSize: 14 }}>{t.n}</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>{t.e}</Text>
              </View>
              <Pill tone={t.tone}>{t.r}</Pill>
            </Card>
          ))}
        </View>

        <Eyebrow style={{ marginTop: 22 }}>Role permissions</Eyebrow>
        <Card pad={0} style={{ marginTop: 10 }}>
          {perms.map((p, i, arr) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                padding: 16,
                borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                borderBottomColor: T.hairline,
              }}
            >
              <Text style={{ fontSize: 13, color: T.ink70, flex: 1 }}>{p.l}</Text>
              <Text style={{ fontSize: 12, fontWeight: '700', color: T.ink }}>{p.a}</Text>
            </View>
          ))}
        </Card>
      </View>
    </Screen>
  );
}
