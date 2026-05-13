import React from 'react';
import { View, Text } from 'react-native';
import { T, palette } from '../theme/tokens';
import { Icons } from './Icons';
import { DEV_PROFILE } from '../lib/mockData';

export function DevHeader({ unread = 3 }: { unread?: number }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 16,
        paddingVertical: 4,
        justifyContent: 'space-between',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            backgroundColor: palette.p500,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 14, letterSpacing: -0.5 }}>AC</Text>
        </View>
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontWeight: '700', fontSize: 14, letterSpacing: -0.3, color: T.ink }}>
              {DEV_PROFILE.companyName}
            </Text>
            <View
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: T.success,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icons.check size={9} color="#fff" stroke={3} />
            </View>
          </View>
          <Text style={{ fontSize: 10, color: T.ink50, letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>
            Verified developer · {DEV_PROFILE.rcNumber}
          </Text>
        </View>
      </View>
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 12,
          backgroundColor: '#fff',
          borderWidth: 1,
          borderColor: T.hairline,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icons.bell size={18} color={T.ink} />
        {unread > 0 ? (
          <View
            style={{
              position: 'absolute',
              top: 7,
              right: 7,
              width: 8,
              height: 8,
              borderRadius: 999,
              backgroundColor: palette.p500,
              borderWidth: 2,
              borderColor: '#fff',
            }}
          />
        ) : null}
      </View>
    </View>
  );
}
