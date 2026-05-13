import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Icons } from './Icons';
import { T, palette } from '../theme/tokens';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type TabId = 'home' | 'properties' | 'funding' | 'payouts' | 'profile';

const items: { id: TabId; label: string; icon: keyof typeof Icons; path: string }[] = [
  { id: 'home', label: 'Overview', icon: 'home', path: '/(tabs)/home' },
  { id: 'properties', label: 'Properties', icon: 'building', path: '/(tabs)/properties' },
  { id: 'funding', label: 'Funding', icon: 'chart', path: '/(tabs)/funding' },
  { id: 'payouts', label: 'Payouts', icon: 'coin', path: '/(tabs)/payouts' },
  { id: 'profile', label: 'Profile', icon: 'user', path: '/(tabs)/profile' },
];

export function DevTabBar({ active }: { active: TabId }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingTop: 8,
        paddingBottom: Math.max(12, insets.bottom),
        backgroundColor: 'rgba(255,255,255,0.96)',
        borderTopWidth: 1,
        borderTopColor: T.hairline,
        flexDirection: 'row',
        justifyContent: 'space-around',
      }}
    >
      {items.map((it) => {
        const a = it.id === active;
        const IconCmp = Icons[it.icon];
        return (
          <Pressable
            key={it.id}
            onPress={() => router.replace(it.path as any)}
            style={{ alignItems: 'center', gap: 3, paddingVertical: 4, paddingHorizontal: 8 }}
          >
            <IconCmp size={22} color={a ? palette.p600 : T.ink50} stroke={a ? 2 : 1.7} />
            <Text
              style={{
                fontSize: 10,
                fontWeight: a ? '700' : '500',
                color: a ? palette.p600 : T.ink50,
                letterSpacing: 0.1,
              }}
            >
              {it.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
