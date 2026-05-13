import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { Input, Picker, StepBar } from '../../components/Form';
import { DocRow } from '../../components/DocRow';
import { palette } from '../../theme/tokens';

export default function KybFinancials() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Financials & bank" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8 }}>
        <StepBar current={4} total={4} />
        <Display size={24} style={{ marginTop: 18 }}>
          Money rails
        </Display>

        <View style={{ marginTop: 22, gap: 14 }}>
          <Input label="Annual Revenue (NGN)" value="₦ 11,420,000,000" mono />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Input label="Completed Projects" value="12" mono />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="Active Projects" value="4" mono />
            </View>
          </View>

          <Eyebrow style={{ marginTop: 8 }}>Payout bank account</Eyebrow>
          <Picker label="Bank" value="Guaranty Trust Bank" />
          <Input label="Account Number" value="0214184218" mono rightHint="Verify" />
          <Card style={{ backgroundColor: palette.p50, borderColor: 'transparent' }} pad={12}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Icons.check size={18} color={palette.p600} />
              <Text style={{ flex: 1, fontSize: 13, fontWeight: '600', color: palette.p700 }}>
                ALDGATE CONGRESS LIMITED · verified via NIBSS name enquiry
              </Text>
            </View>
          </Card>

          <Eyebrow style={{ marginTop: 8 }}>Audited accounts</Eyebrow>
          <DocRow name="Audited Accounts 2024" status="verified" size="6.2 MB" date="14 Mar 2026" />
          <DocRow name="Audited Accounts 2023" status="verified" size="5.8 MB" date="14 Mar 2026" />
          <DocRow name="Audited Accounts 2025" status="action_required" size="—" date="Due 31 May" />
        </View>

        <View style={{ marginTop: 22 }}>
          <Btn onPress={() => router.push('/kyb/status')}>Submit for review</Btn>
        </View>
      </View>
    </Screen>
  );
}
