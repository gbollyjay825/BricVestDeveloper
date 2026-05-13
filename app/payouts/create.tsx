import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Input, Picker } from '../../components/Form';
import { Btn } from '../../components/Btn';
import { DocRow } from '../../components/DocRow';
import { T, palette } from '../../theme/tokens';

export default function PayoutCreate() {
  return (
    <Screen>
      <PageHeader title="New distribution" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Eyebrow>Ajah Garden City Phase 1 · H1 2026</Eyebrow>
        <Display size={24} style={{ marginTop: 4 }}>
          Upload rental evidence
        </Display>

        <View style={{ marginTop: 22, gap: 14 }}>
          <Picker label="Property" value="Ajah Garden City Phase 1" />
          <Picker label="Period" value="H1 2026 · Jan – Jun 2026" />
          <Input label="Gross Rental Collected (NGN)" value="₦ 280,000,000" mono />

          <Eyebrow style={{ marginTop: 8 }}>Required uploads</Eyebrow>
          <DocRow name="Rent roll (PDF/XLSX)" status="verified" size="2.1 MB" date="Uploaded today" />
          <DocRow name="Tenant ledger" status="verified" size="1.4 MB" date="Uploaded today" />
          <DocRow name="Bank statement · last 90 days" status="action_required" size="—" date="Required" />
          <DocRow name="WHT remittance receipt" status="pending" size="—" date="Optional" />
        </View>

        <Card pad={16} style={{ marginTop: 22, backgroundColor: palette.p50, borderColor: 'transparent' }}>
          <Eyebrow>Auto-calculated · investor payout</Eyebrow>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
            <View>
              <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>
                Net distributable
              </Text>
              <Display size={22} style={{ marginTop: 4 }}>
                ₦ 220.5M
              </Display>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase' }}>Per sqm</Text>
              <Display size={22} style={{ marginTop: 4 }}>
                ₦ 78,750
              </Display>
            </View>
          </View>
          <Text style={{ marginTop: 12, fontSize: 11, color: T.ink50 }}>
            342 investors · BricVest fee 1.5% · WHT 10% applied at source
          </Text>
        </Card>

        <Btn style={{ marginTop: 22 }}>Submit for BricVest verification</Btn>
        <Btn variant="secondary" style={{ marginTop: 10 }}>
          Save draft
        </Btn>
      </View>
    </Screen>
  );
}
