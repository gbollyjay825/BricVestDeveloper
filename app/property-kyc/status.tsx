import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Display, Eyebrow } from '../../components/Text';
import { Card } from '../../components/Card';
import { Pill } from '../../components/Pill';
import { Btn } from '../../components/Btn';
import { Icons } from '../../components/Icons';
import { PROPERTY_KYC_STEPS } from '../../lib/mockData';
import { T, palette } from '../../theme/tokens';

export default function PropertyKycStatus() {
  return (
    <Screen>
      <PageHeader title="" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40, alignItems: 'center' }}>
        <View
          style={{
            width: 88,
            height: 88,
            borderRadius: 999,
            backgroundColor: palette.p500,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icons.bolt size={36} color="#fff" />
        </View>
        <Display size={28} style={{ marginTop: 18, textAlign: 'center' }}>
          Property in review
        </Display>
        <Text style={{ color: T.ink50, fontSize: 14, marginTop: 8, lineHeight: 21, textAlign: 'center', maxWidth: 280 }}>
          BricVest legal & valuation teams are auditing{' '}
          <Text style={{ color: T.ink, fontWeight: '700' }}>Banana Island Villa</Text>. Expected decision in 3–5 business
          days.
        </Text>
      </View>

      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Card pad={0}>
          {PROPERTY_KYC_STEPS.map((s, i, arr) => (
            <View
              key={s.id}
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
                  backgroundColor:
                    s.status === 'complete' ? T.successBg : s.status === 'current' ? palette.p50 : '#F3F1ED',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {s.status === 'complete' ? (
                  <Icons.check size={16} color={T.success} stroke={2.5} />
                ) : s.status === 'current' ? (
                  <Icons.bolt size={16} color={palette.p600} />
                ) : (
                  <Text style={{ fontSize: 12, fontWeight: '700', color: T.ink50 }}>{i + 1}</Text>
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: '700', fontSize: 14 }}>{s.label}</Text>
                <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>{s.desc}</Text>
              </View>
              {s.status === 'current' && <Pill tone="brand">In review</Pill>}
            </View>
          ))}
        </Card>

        <Card pad={16} style={{ marginTop: 14 }}>
          <Eyebrow>Compliance message · 09:14 today</Eyebrow>
          <View style={{ marginTop: 10, padding: 14, backgroundColor: '#FBF9F5', borderRadius: 12 }}>
            <Text style={{ fontSize: 13, color: T.ink70, lineHeight: 19 }}>
              "Title document looks clean. Please share the original Sale Deed page 4 — your scan is partially cropped."
            </Text>
            <Text style={{ fontSize: 11, color: T.ink50, marginTop: 6 }}>— Tola, BricVest Legal</Text>
          </View>
          <Btn variant="secondary" size="sm" style={{ marginTop: 12 }} icon={<Icons.upload size={14} color={T.ink} />}>
            Reply with attachment
          </Btn>
        </Card>
      </View>
    </Screen>
  );
}
