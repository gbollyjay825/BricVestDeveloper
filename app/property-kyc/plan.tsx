import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { ImgBox } from '../../components/ImgBox';
import { Input, Picker, Textarea, StepBar } from '../../components/Form';
import { Btn } from '../../components/Btn';
import { DocRow } from '../../components/DocRow';

export default function PropertyKycPlan() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="Approved building plan" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <StepBar current={3} total={6} />
        <Display size={24} style={{ marginTop: 18 }}>
          What are you building?
        </Display>

        <View style={{ marginTop: 18, flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <ImgBox src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=70" h={120} r={12} />
          </View>
          <View style={{ flex: 1 }}>
            <ImgBox src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=70" h={120} r={12} />
          </View>
        </View>

        <View style={{ marginTop: 16, gap: 14 }}>
          <Picker label="Building Type" value="Mixed-use Tower · 16 floors" />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Input label="Units" value="62" mono />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="Floors" value="16" mono />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="GFA (sqm)" value="14,200" mono />
            </View>
          </View>
          <Textarea
            label="Project Description"
            value="Boutique mixed-use tower with 48 luxury residences and 14 office floors. Sustainable design, LEED Silver target."
            chars="142 / 400"
          />
          <Picker label="Sustainability Target" value="LEED Silver (in progress)" />

          <Eyebrow style={{ marginTop: 8 }}>Approvals</Eyebrow>
          <DocRow name="LASBCA-approved drawings" status="verified" size="14.6 MB" date="14 Mar 2026" />
          <DocRow name="EIA report" status="verified" size="8.2 MB" date="14 Mar 2026" />
          <DocRow name="Structural drawings (SCC stamped)" status="verified" size="6.8 MB" date="14 Mar 2026" />
          <DocRow name="3D render pack" status="pending" size="—" date="For marketing" />
        </View>

        <Btn style={{ marginTop: 22 }} onPress={() => router.push('/property-kyc/financial')}>
          Save & continue · Financial model
        </Btn>
      </View>
    </Screen>
  );
}
