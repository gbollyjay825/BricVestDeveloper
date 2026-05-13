import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Input, Hint } from '../../components/Form';
import { Btn } from '../../components/Btn';
import { T, palette } from '../../theme/tokens';

export default function Register() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8 }}>
        <Eyebrow>Developer signup · Step 1 of 2</Eyebrow>
        <Display size={28} style={{ marginTop: 8 }}>
          Create your developer account
        </Display>
        <Text style={{ color: T.ink50, marginTop: 8, fontSize: 14, lineHeight: 21 }}>
          You'll complete{' '}
          <Text style={{ color: T.ink, fontWeight: '700' }}>company KYB</Text> after signup. Compliance review takes 2–3
          business days.
        </Text>

        <View style={{ marginTop: 28, gap: 14 }}>
          <Input label="Legal Company Name" value="Aldgate Congress Limited" />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={{ flex: 1 }}>
              <Input label="RC Number" value="RC-1284773" mono />
            </View>
            <View style={{ flex: 1 }}>
              <Input label="Year of Incorporation" value="2014" mono />
            </View>
          </View>
          <Input label="Registered Email" value="tunde@aldgate.ng" />
          <Input label="Phone" value="+234 802 411 9020" />
          <Input label="Password" value="••••••••••••" rightHint="Show" />
          <Hint>
            By continuing you accept BricVest's <Text style={{ textDecorationLine: 'underline' }}>Developer Terms</Text>{' '}
            and <Text style={{ textDecorationLine: 'underline' }}>Listing Agreement</Text>.
          </Hint>
        </View>

        <View style={{ marginTop: 24 }}>
          <Btn onPress={() => router.push('/kyb/intro')}>Create developer account</Btn>
          <Text style={{ textAlign: 'center', marginTop: 16, fontSize: 13, color: T.ink50 }}>
            Already have an account?{' '}
            <Text onPress={() => router.push('/auth/login')} style={{ color: palette.p600, fontWeight: '700' }}>
              Sign in
            </Text>
          </Text>
        </View>
      </View>
    </Screen>
  );
}
