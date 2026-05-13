import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { Display } from '../../components/Text';
import { Card } from '../../components/Card';
import { Pill } from '../../components/Pill';
import { Icons } from '../../components/Icons';
import { T, palette } from '../../theme/tokens';

export default function KybStatus() {
  const router = useRouter();
  return (
    <Screen>
      <View style={{ paddingTop: 40, paddingBottom: 24, paddingHorizontal: 20, alignItems: 'center' }}>
        <View style={{ width: 88, height: 88, alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <Svg width={88} height={88} viewBox="0 0 88 88" style={{ position: 'absolute' }}>
            <Circle cx="44" cy="44" r="40" fill="none" stroke="#E9E5DF" strokeWidth="4" />
            <Circle
              cx="44"
              cy="44"
              r="40"
              fill="none"
              stroke={palette.p500}
              strokeWidth="4"
              strokeDasharray="251"
              strokeDashoffset="63"
              strokeLinecap="round"
              transform="rotate(-90 44 44)"
            />
          </Svg>
          <Text style={{ fontWeight: '800', fontSize: 22, color: palette.p600 }}>75%</Text>
        </View>
        <Display size={28} style={{ marginTop: 18, textAlign: 'center' }}>
          Under review
        </Display>
        <Text style={{ color: T.ink50, marginTop: 8, fontSize: 14, lineHeight: 21, textAlign: 'center', maxWidth: 280 }}>
          BricVest compliance is auditing your submission. Estimated{' '}
          <Text style={{ color: T.ink, fontWeight: '700' }}>1 business day</Text> remaining.
        </Text>
      </View>

      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Card pad={0}>
          {[
            { l: 'Company info', s: 'verified', t: 'Reviewed 09 May' },
            { l: 'Directors & owners', s: 'verified', t: 'Reviewed 09 May' },
            { l: 'Documents', s: 'verified', t: 'Reviewed 10 May' },
            { l: 'Financials & bank', s: 'in_progress', t: 'In review since 10 May' },
          ].map((x, i, arr) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 16,
                borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                borderBottomColor: T.hairline,
              }}
            >
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 999,
                  backgroundColor: x.s === 'verified' ? T.successBg : palette.p50,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {x.s === 'verified' ? (
                  <Icons.check size={16} color={T.success} stroke={2.5} />
                ) : (
                  <Icons.bolt size={16} color={palette.p600} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '700', fontSize: 14 }}>{x.l}</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginTop: 1 }}>{x.t}</Text>
              </View>
              {x.s === 'in_progress' && <Pill tone="brand">Reviewing</Pill>}
            </View>
          ))}
        </Card>

        <Card pad={14} style={{ marginTop: 14, backgroundColor: T.ink, borderColor: 'transparent' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Icons.help size={20} color="#fff" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', fontSize: 13, color: '#fff' }}>Need to add a document?</Text>
              <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>
                Compliance will message you if anything is missing.
              </Text>
            </View>
            <Icons.chevR size={18} color="rgba(255,255,255,0.6)" />
          </View>
        </Card>

        <Text
          onPress={() => router.replace('/(tabs)/home')}
          style={{ marginTop: 22, textAlign: 'center', fontSize: 13, color: palette.p600, fontWeight: '700' }}
        >
          Skip to dashboard preview →
        </Text>
      </View>
    </Screen>
  );
}
