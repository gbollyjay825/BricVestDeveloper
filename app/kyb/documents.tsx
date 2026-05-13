import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display } from '../../components/Text';
import { Card } from '../../components/Card';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { StepBar } from '../../components/Form';
import { DocRow } from '../../components/DocRow';
import { DEV_DOCUMENTS } from '../../lib/mockData';
import { T, palette } from '../../theme/tokens';

export default function KybDocuments() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Documents" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8 }}>
        <StepBar current={3} total={4} />
        <Display size={24} style={{ marginTop: 18 }}>
          Upload company papers
        </Display>

        <View style={{ marginTop: 18 }}>
          {DEV_DOCUMENTS.slice(0, 7).map((d) => (
            <DocRow key={d.id} name={d.name} status={d.status as any} size={d.size} date={d.date} />
          ))}
        </View>

        <Card
          style={{ marginTop: 16, backgroundColor: palette.p50, borderColor: palette.p300, borderStyle: 'dashed' }}
          pad={14}
        >
          <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
            <Icons.warning size={18} color={palette.p600} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 13, color: palette.p700 }}>Quality matters</Text>
              <Text style={{ fontSize: 12, color: T.ink70, marginTop: 4, lineHeight: 18 }}>
                Documents must be PDFs, &lt; 10 MB each. Photos of scans must be in focus, all corners visible. Blurred
                scans are auto-rejected.
              </Text>
            </View>
          </View>
        </Card>

        <View style={{ marginTop: 22 }}>
          <Btn onPress={() => router.push('/kyb/financials')}>Continue · Financials</Btn>
        </View>
      </View>
    </Screen>
  );
}
