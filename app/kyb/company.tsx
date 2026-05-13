import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display } from '../../components/Text';
import { Input, Picker, Textarea, StepBar } from '../../components/Form';
import { Btn } from '../../components/Btn';

export default function KybCompany() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Company info" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8 }}>
        <StepBar current={1} total={4} />
        <Display size={24} style={{ marginTop: 18 }}>
          Tell us about your entity
        </Display>

        <View style={{ marginTop: 22, gap: 14 }}>
          <Input label="Legal Name" value="Aldgate Congress Limited" />
          <Input label="Trading Name (if different)" value="Aldgate Congress" />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Input label="RC Number" value="RC-1284773" mono />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="TIN" value="21847362-0001" mono />
            </View>
          </View>
          <Picker label="Company Type" value="Private Limited Company" />
          <Input label="Registered Address" value="14 Akin Adesola, Victoria Island, Lagos" />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Picker label="State of Registration" value="Lagos" />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="Year Founded" value="2014" mono />
            </View>
          </View>
          <Input label="Website" value="aldgatecongress.ng" optional />
          <Textarea
            label="Primary Business Description"
            value="Lagos-headquartered residential & mixed-use developer. Active portfolio: Lekki, Ikoyi, V.I., Abuja."
            chars="148 / 300"
          />
        </View>

        <View style={{ marginTop: 22 }}>
          <Btn onPress={() => router.push('/kyb/directors')}>Continue · Directors</Btn>
        </View>
      </View>
    </Screen>
  );
}
