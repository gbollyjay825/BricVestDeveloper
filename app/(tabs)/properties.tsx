import React from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '../../components/Screen';
import { PageHeader } from '../../components/PageHeader';
import { Pill } from '../../components/Pill';
import { PropertyRowCard } from '../../components/PropertyRowCard';
import { Icons } from '../../components/Icons';
import { DEV_PROJECTS } from '../../lib/mockData';
import { palette } from '../../theme/tokens';

const buckets = [
  { id: 'all', label: 'All · 6' },
  { id: 'live', label: 'Live · 2' },
  { id: 'closing', label: 'Closing · 1' },
  { id: 'review', label: 'In review · 1' },
  { id: 'draft', label: 'Drafts · 1' },
  { id: 'done', label: 'Yielding · 1' },
];

export default function Properties() {
  const router = useRouter();
  return (
    <Screen tab="properties">
      <PageHeader
        title="Properties"
        onBack={false}
        right={
          <Pressable
            onPress={() => router.push('/properties/create')}
            style={{
              width: 36,
              height: 36,
              borderRadius: 11,
              backgroundColor: palette.p500,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icons.plus size={18} color="#fff" stroke={2.5} />
          </Pressable>
        }
      />

      <View style={{ paddingHorizontal: 16, paddingBottom: 80 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', gap: 8, paddingVertical: 4, paddingBottom: 14 }}>
            {buckets.map((b, i) => (
              <Pill key={b.id} tone={i === 0 ? 'inkSolid' : 'neutral'}>
                {b.label}
              </Pill>
            ))}
          </View>
        </ScrollView>

        <View style={{ gap: 12 }}>
          {DEV_PROJECTS.map((p) => (
            <Pressable key={p.id} onPress={() => router.push('/properties/detail')}>
              <PropertyRowCard p={p} />
            </Pressable>
          ))}
        </View>
      </View>
    </Screen>
  );
}
