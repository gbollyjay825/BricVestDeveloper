import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { Eyebrow } from '../../components/Text';
import { Pill } from '../../components/Pill';
import { Btn } from '../../components/Btn';
import { Icons, IconName } from '../../components/Icons';
import { DEV_PROFILE } from '../../lib/mockData';
import { T, palette } from '../../theme/tokens';

function SettingRow({
  icon,
  label,
  sub,
  last,
  warn,
  onPress,
}: {
  icon: IconName;
  label: string;
  sub: string;
  last?: boolean;
  warn?: boolean;
  onPress?: () => void;
}) {
  const I = Icons[icon];
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: T.hairline,
      }}
    >
      <View
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          backgroundColor: warn ? T.warnBg : palette.p50,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <I size={18} color={warn ? T.warn : palette.p600} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: '700', fontSize: 14, letterSpacing: -0.2 }}>{label}</Text>
        <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>{sub}</Text>
      </View>
      {warn ? <Pill tone="warn">1</Pill> : <Icons.chevR size={16} color={T.ink50} />}
    </Pressable>
  );
}

export default function Profile() {
  const router = useRouter();
  return (
    <Screen tab="profile" noPad>
      <View style={{ backgroundColor: T.ink, paddingTop: 54, paddingBottom: 32, paddingHorizontal: 20 }}>
        <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: palette.p500,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#fff', fontWeight: '800', fontSize: 22, letterSpacing: -0.5 }}>AC</Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 20, letterSpacing: -0.4 }}>
                {DEV_PROFILE.companyName}
              </Text>
              <View
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 999,
                  backgroundColor: T.success,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icons.check size={10} color="#fff" stroke={3} />
              </View>
            </View>
            <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 4 }}>
              {DEV_PROFILE.rcNumber} · since 2014
            </Text>
          </View>
        </View>
        <View
          style={{
            flexDirection: 'row',
            gap: 18,
            marginTop: 22,
            paddingTop: 22,
            borderTopWidth: 1,
            borderTopColor: 'rgba(255,255,255,0.1)',
          }}
        >
          <View>
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 20 }}>
              {DEV_PROFILE.rating}
              <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}> / 5</Text>
            </Text>
            <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>
              Rating
            </Text>
          </View>
          <View>
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 20 }}>{DEV_PROFILE.completed}</Text>
            <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>
              Completed
            </Text>
          </View>
          <View>
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 20 }}>
              {DEV_PROFILE.totalInvestors.toLocaleString()}
            </Text>
            <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>
              Investors
            </Text>
          </View>
        </View>
      </View>

      <View style={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 24 }}>
        <Eyebrow>Account</Eyebrow>
        <Card pad={0} style={{ marginTop: 10 }}>
          <SettingRow icon="building" label="Company details" sub="CAC, MEMART, beneficial owners" />
          <SettingRow icon="user" label="Directors" sub="5 verified directors" />
          <SettingRow icon="doc" label="Documents" sub="9 files · 1 action needed" warn />
          <SettingRow icon="coin" label="Payout bank" sub="GTBank ••••4218" last />
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Operations</Eyebrow>
        <Card pad={0} style={{ marginTop: 10 }}>
          <SettingRow icon="user" label="Team members" sub="4 users · 2 admins" onPress={() => router.push('/settings/team')} />
          <SettingRow icon="bell" label="Notifications" sub="Push, email, SMS" />
          <SettingRow icon="shield" label="Security" sub="2FA on · Face ID" onPress={() => router.push('/settings/security')} />
          <SettingRow icon="download" label="Export & reports" sub="CSV · PDF · API" last />
        </Card>

        <Eyebrow style={{ marginTop: 22 }}>Support</Eyebrow>
        <Card pad={0} style={{ marginTop: 10 }}>
          <SettingRow icon="help" label="Help & guides" sub="Developer playbook · video tutorials" />
          <SettingRow icon="chat" label="Talk to BricVest" sub="Dedicated account manager" />
          <SettingRow icon="doc" label="Legal" sub="Listing agreement · NDPR · ToS" last />
        </Card>

        <Btn variant="ghost" style={{ marginTop: 18 }} textStyle={{ color: T.error }}>
          Sign out
        </Btn>

        <Text style={{ marginTop: 22, textAlign: 'center', fontSize: 11, color: T.ink50, letterSpacing: 1 }}>
          BRICVEST DEVELOPER · v2.1.4
        </Text>
      </View>
    </Screen>
  );
}
