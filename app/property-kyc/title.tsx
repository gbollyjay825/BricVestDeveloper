import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Input, Picker, StepBar } from '../../components/Form';
import { Btn } from '../../components/Btn';
import { DocRow } from '../../components/DocRow';
import { T } from '../../theme/tokens';

export default function PropertyKycTitle() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Land title" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <StepBar current={1} total={6} />
        <Display size={24} style={{ marginTop: 18 }}>
          Prove the land
        </Display>
        <Text style={{ color: T.ink50, fontSize: 13, marginTop: 6 }}>
          Upload your Certificate of Occupancy and chain-of-title. Survey plan number must match the title document.
        </Text>

        <View style={{ marginTop: 22, gap: 14 }}>
          <Picker label="Title Type" value="Certificate of Occupancy (Statutory)" />
          <Input label="Title Number" value="CoO LA/12847/2018" mono />
          <Input label="Property Address" value="Plot 17, Banana Island, Ikoyi, Lagos" />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Input label="Survey Plan Number" value="LS/D/3892/2018" mono />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="Land Size (sqm)" value="4,200" mono />
            </View>
          </View>
          <Picker label="Title Status" value="Free of encumbrance" />

          <Eyebrow style={{ marginTop: 8 }}>Required documents</Eyebrow>
          <DocRow name="Certificate of Occupancy (PDF)" status="verified" size="3.8 MB" date="Uploaded today" />
          <DocRow name="Survey plan with coordinates" status="verified" size="1.2 MB" date="Uploaded today" />
          <DocRow name="Deed of Assignment / Sale" status="action_required" size="—" date="Pending" />
          <DocRow name="Search report (BricVest legal)" status="pending" size="—" date="We commission this" />
        </View>

        <View style={{ marginTop: 22, gap: 10 }}>
          <Btn onPress={() => router.push('/property-kyc/survey')}>Save & continue · Survey</Btn>
          <Btn variant="secondary">Save draft</Btn>
        </View>
      </View>
    </Screen>
  );
}
