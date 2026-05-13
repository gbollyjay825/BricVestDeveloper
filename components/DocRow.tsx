import React from 'react';
import { View, Text } from 'react-native';
import { T } from '../theme/tokens';
import { Icons } from './Icons';
import { StatusBadge } from './StatusBadge';

type Status = 'verified' | 'pending' | 'action_required' | 'rejected';

const sMap: Record<Status, { color: string; bg: string; icon: React.ReactNode }> = {
  verified: { color: T.success, bg: T.successBg, icon: <Icons.check size={16} color={T.success} stroke={2.5} /> },
  pending: { color: T.ink50, bg: '#F3F3F2', icon: <Icons.upload size={16} color={T.ink50} /> },
  action_required: { color: T.warn, bg: T.warnBg, icon: <Icons.warning size={14} color={T.warn} /> },
  rejected: { color: T.error, bg: T.errorBg, icon: <Icons.x size={16} color={T.error} /> },
};

export function DocRow({
  name,
  status = 'pending',
  size,
  date,
  action,
}: {
  name: string;
  status?: Status;
  size?: string;
  date?: string;
  action?: React.ReactNode;
}) {
  const s = sMap[status];
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: T.hairline,
      }}
    >
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          backgroundColor: s.bg,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {s.icon}
      </View>
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={{ fontWeight: '600', fontSize: 14, color: T.ink, letterSpacing: -0.2 }}>{name}</Text>
        {(size || date) && (
          <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>
            {size}
            {size && date ? ' · ' : ''}
            {date}
          </Text>
        )}
      </View>
      {action || <StatusBadge status={status} />}
    </View>
  );
}
