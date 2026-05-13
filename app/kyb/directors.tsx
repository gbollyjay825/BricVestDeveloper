import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display } from '../../components/Text';
import { Card } from '../../components/Card';
import { Avatar } from '../../components/Avatar';
import { StatusBadge } from '../../components/StatusBadge';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { StepBar, CheckChip } from '../../components/Form';
import { DIRECTORS } from '../../lib/mockData';
import { T } from '../../theme/tokens';

export default function KybDirectors() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Directors & owners" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8 }}>
        <StepBar current={2} total={4} />
        <Display size={24} style={{ marginTop: 18 }}>
          5 directors on file
        </Display>
        <Text style={{ color: T.ink50, marginTop: 6, fontSize: 13 }}>
          BVN + selfie verification required for any director with{' '}
          <Text style={{ color: T.ink, fontWeight: '700' }}>{'> 5%'}</Text> ownership.
        </Text>

        <View style={{ marginTop: 18, gap: 10 }}>
          {DIRECTORS.map((d) => (
            <Card key={d.id} pad={12}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Avatar name={d.name} size={42} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: '700', fontSize: 14, letterSpacing: -0.2 }}>{d.name}</Text>
                  <Text style={{ fontSize: 11, color: T.ink50, marginTop: 1 }}>{d.role}</Text>
                  <Text style={{ fontSize: 11, color: T.ink50, marginTop: 4 }}>{d.share}% share</Text>
                </View>
                <StatusBadge status={d.status} />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  gap: 6,
                  marginTop: 12,
                  paddingTop: 10,
                  borderTopWidth: 1,
                  borderTopColor: T.hairline,
                  borderStyle: 'dashed',
                }}
              >
                <CheckChip label="BVN" status={d.bvn} />
                <CheckChip label="Selfie" status={d.selfie} />
                <CheckChip label="ID" status={d.status} />
              </View>
            </Card>
          ))}
        </View>

        <Btn variant="secondary" icon={<Icons.plus size={18} color={T.ink} />} style={{ marginTop: 14 }}>
          Add another director
        </Btn>

        <View style={{ marginTop: 22 }}>
          <Btn onPress={() => router.push('/kyb/documents')}>Continue · Documents</Btn>
        </View>
      </View>
    </Screen>
  );
}
