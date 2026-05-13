import React from 'react';
import { View, Text } from 'react-native';
import { Screen } from '../components/Screen';
import { PageHeader } from '../components/PageHeader';
import { Card } from '../components/Card';
import { Tabs } from '../components/Tabs';
import { Icons } from '../components/Icons';
import { DEV_NOTIFS } from '../lib/mockData';
import { T, palette } from '../theme/tokens';

const toneColor: Record<string, { bg: string; fg: string }> = {
  warn: { bg: T.warnBg, fg: T.warn },
  brand: { bg: palette.p50, fg: palette.p600 },
  success: { bg: T.successBg, fg: T.success },
};

const iconFor = (type: string) => {
  switch (type) {
    case 'review':
      return Icons.shield;
    case 'funding':
      return Icons.chart;
    case 'milestone':
      return Icons.building;
    case 'payout':
      return Icons.coin;
    case 'kyc':
      return Icons.doc;
    default:
      return Icons.user;
  }
};

export default function Notifications() {
  return (
    <Screen>
      <PageHeader title="Activity" />
      <View style={{ paddingHorizontal: 20, paddingBottom: 40 }}>
        <Tabs
          items={[
            { id: 'all', label: 'All' },
            { id: 'actions', label: 'Actions · 3' },
            { id: 'updates', label: 'Updates' },
          ]}
        />
        <View style={{ marginTop: 16, gap: 8 }}>
          {DEV_NOTIFS.map((n) => {
            const c = toneColor[n.tone] || toneColor.brand;
            const Icon = iconFor(n.type);
            return (
              <Card key={n.id} pad={14} style={{ borderColor: n.unread ? palette.p200 : T.hairline }}>
                <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: c.bg,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} color={c.fg} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                      <Text style={{ fontWeight: '700', fontSize: 13, letterSpacing: -0.2, flex: 1 }}>{n.title}</Text>
                      <Text style={{ fontSize: 11, color: T.ink50 }}>{n.ago}</Text>
                    </View>
                    <Text style={{ fontSize: 12, color: T.ink70, marginTop: 4, lineHeight: 18 }}>{n.body}</Text>
                  </View>
                  {n.unread && (
                    <View style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: palette.p500, marginTop: 14 }} />
                  )}
                </View>
              </Card>
            );
          })}
        </View>
      </View>
    </Screen>
  );
}
