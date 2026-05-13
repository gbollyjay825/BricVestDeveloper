import React from 'react';
import { View, Text } from 'react-native';
import { Card } from './Card';
import { ImgBox } from './ImgBox';
import { StatusBadge } from './StatusBadge';
import { FundingMeter } from './FundingMeter';
import { Btn } from './Btn';
import { Icons } from './Icons';
import { T, palette } from '../theme/tokens';
import type { DevProject } from '../lib/mockData';

export function PropertyRowCard({ p }: { p: DevProject }) {
  return (
    <Card pad={0} style={{ overflow: 'hidden' }}>
      {p.img ? (
        <ImgBox src={p.img} h={140} r={0} />
      ) : (
        <View
          style={{
            height: 140,
            backgroundColor: '#F3F1ED',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: T.ink50, fontSize: 12, fontWeight: '600' }}>No cover image yet</Text>
        </View>
      )}
      <View style={{ padding: 14, paddingHorizontal: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
              <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1 }}>{p.code}</Text>
              <Text style={{ fontSize: 10, color: T.ink50 }}>·</Text>
              <Text style={{ fontSize: 10, color: T.ink50 }}>{p.type}</Text>
            </View>
            <Text style={{ fontWeight: '700', fontSize: 16, letterSpacing: -0.3, marginTop: 2 }}>{p.title}</Text>
            <Text style={{ fontSize: 12, color: T.ink50, marginTop: 2 }}>{p.location}</Text>
          </View>
          <StatusBadge status={p.status} />
        </View>

        {p.status !== 'draft' && p.status !== 'kyc_pending' ? (
          <View style={{ marginTop: 12 }}>
            <FundingMeter raised={p.raisedNgn} target={p.targetNgn} investors={p.investors} daysLeft={p.daysToClose} />
          </View>
        ) : (
          <View style={{ marginTop: 12, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icons.bolt size={14} color={palette.p600} />
            <Text style={{ fontSize: 12, color: T.ink70 }}>{p.currentPhase}</Text>
          </View>
        )}

        <View
          style={{
            flexDirection: 'row',
            gap: 8,
            marginTop: 12,
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: T.hairline,
            borderStyle: 'dashed',
          }}
        >
          {p.status === 'draft' && (
            <Btn size="sm" variant="secondary" full={false}>
              Continue draft
            </Btn>
          )}
          {p.status === 'kyc_pending' && (
            <Btn size="sm" variant="secondary" full={false}>
              Review compliance notes
            </Btn>
          )}
          {(p.status === 'live' || p.status === 'funded') && (
            <>
              <Btn size="sm" variant="secondary" full={false}>
                Manage
              </Btn>
              <Btn size="sm" variant="secondary" full={false} icon={<Icons.camera size={14} color={T.ink} />}>
                Update build
              </Btn>
            </>
          )}
          {p.status === 'completed' && (
            <Btn size="sm" variant="secondary" full={false} icon={<Icons.coin size={14} color={T.ink} />}>
              Distribute payout
            </Btn>
          )}
        </View>
      </View>
    </Card>
  );
}
