import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Screen } from '../components/Screen';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Pill } from '../components/Pill';
import { Avatar } from '../components/Avatar';
import { Icons } from '../components/Icons';
import { fmt } from '../lib/format';
import { DEV_INVESTORS } from '../lib/mockData';
import { T, palette } from '../theme/tokens';

export default function Investors() {
  return (
    <Screen>
      <PageHeader
        title="Investors"
        right={
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {[Icons.filter, Icons.download].map((I, i) => (
              <View
                key={i}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 11,
                  backgroundColor: '#fff',
                  borderWidth: 1,
                  borderColor: T.hairline,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <I size={16} color={T.ink} />
              </View>
            ))}
          </View>
        }
      />
      <View style={{ paddingHorizontal: 16, paddingBottom: 40 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', gap: 8, paddingVertical: 12 }}>
            {['All · 287', 'Lekki', 'Ikoyi', 'Pending', 'NGN', 'USD', 'GBP'].map((c, i) => (
              <Pill key={i} tone={i === 0 ? 'inkSolid' : 'neutral'}>
                {c}
              </Pill>
            ))}
          </View>
        </ScrollView>

        <Card pad={0} style={{ overflow: 'hidden' }}>
          {DEV_INVESTORS.map((iv, i, arr) => (
            <View
              key={iv.id}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: 14,
                borderBottomWidth: i < arr.length - 1 ? 1 : 0,
                borderBottomColor: T.hairline,
              }}
            >
              <Avatar name={iv.initials} size={36} />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
                  <Text style={{ fontWeight: '700', fontSize: 14 }}>{iv.initials}</Text>
                  <Text style={{ fontSize: 11, color: T.ink50 }}>{iv.loc}</Text>
                  {iv.ccy !== 'NGN' && (
                    <Pill size="xs" tone={iv.ccy === 'USD' ? 'brand' : 'neutral'}>
                      {iv.ccy}
                    </Pill>
                  )}
                </View>
                <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>
                  {iv.sqm} sqm · {(iv.share * 100).toFixed(2)}% · {iv.date}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontWeight: '700', fontSize: 13 }}>{fmt.ngnShort(iv.amt)}</Text>
                <Text style={{ fontSize: 10, color: T.ink50, marginTop: 2 }}>{iv.status}</Text>
              </View>
            </View>
          ))}
        </Card>

        <Card pad={14} style={{ marginTop: 14, backgroundColor: palette.p50, borderColor: 'transparent' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Icons.shield size={18} color={palette.p600} />
            <Text style={{ flex: 1, fontSize: 12, color: palette.p700 }}>
              <Text style={{ fontWeight: '700' }}>NDPR compliant.</Text> Investor names are shown as initials. Full
              identity is held by BricVest.
            </Text>
          </View>
        </Card>
      </View>
    </Screen>
  );
}
