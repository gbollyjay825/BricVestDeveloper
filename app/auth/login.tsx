import React from 'react';
import { View, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display } from '../../components/Text';
import { Logo } from '../../components/Logo';
import { Input } from '../../components/Form';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { T, palette } from '../../theme/tokens';

export default function Login() {
  const router = useRouter();
  return (
    <Screen>
      <PageHeader title="" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, paddingTop: 8 }}>
        <Logo size={24} />
        <Display size={32} style={{ marginTop: 32 }}>
          Welcome back, Tunde
        </Display>
        <Text style={{ color: T.ink50, marginTop: 8, fontSize: 14 }}>Aldgate Congress · Last login 09:22 from Lagos</Text>

        <View style={{ marginTop: 32, gap: 14 }}>
          <Input label="Email" value="tunde@aldgate.ng" />
          <Input label="Password" value="••••••••••••" rightHint="Show" />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 5,
                  backgroundColor: palette.p500,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icons.check size={12} color="#fff" stroke={3} />
              </View>
              <Text style={{ fontSize: 13, color: T.ink70 }}>Remember device</Text>
            </View>
            <Text style={{ fontSize: 13, color: palette.p600, fontWeight: '600' }}>Forgot password?</Text>
          </View>
        </View>

        <View style={{ marginTop: 24, gap: 10 }}>
          <Btn onPress={() => router.replace('/(tabs)/home')}>Sign in</Btn>
          <Btn variant="secondary" icon={<Icons.face size={20} color={T.ink} />}>
            Use Face ID
          </Btn>
        </View>

        <View style={{ marginTop: 32, alignItems: 'center' }}>
          <Text style={{ fontSize: 12, color: T.ink50 }}>
            Need investor app?{' '}
            <Text style={{ color: palette.p600, fontWeight: '700' }}>Switch to BricVest</Text>
          </Text>
        </View>
      </View>
    </Screen>
  );
}
