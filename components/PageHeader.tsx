import React from 'react';
import { View, Pressable, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Icons } from './Icons';
import { T } from '../theme/tokens';

export function PageHeader({
  title,
  right,
  onBack = true,
  dark = false,
}: {
  title?: string;
  right?: React.ReactNode;
  onBack?: boolean;
  dark?: boolean;
}) {
  const router = useRouter();
  return (
    <View
      style={{
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
      }}
    >
      {onBack ? (
        <Pressable
          onPress={() => router.back()}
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
          <Icons.chevL size={18} color={T.ink} stroke={2} />
        </Pressable>
      ) : null}
      <Text
        style={{
          flex: 1,
          fontWeight: '700',
          fontSize: 17,
          letterSpacing: -0.3,
          color: dark ? '#fff' : T.ink,
        }}
      >
        {title}
      </Text>
      {right}
    </View>
  );
}
