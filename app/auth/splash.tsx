import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Logo } from '../../components/Logo';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Splash() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <Pressable onPress={() => router.push('/auth/register')} style={{ flex: 1, backgroundColor: '#0B0B12' }}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 28,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}
      >
        <View
          style={{
            position: 'absolute',
            top: -60,
            left: -80,
            width: 300,
            height: 300,
            borderRadius: 999,
            backgroundColor: 'rgba(79,70,229,0.35)',
            opacity: 0.6,
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: -80,
            right: -90,
            width: 320,
            height: 320,
            borderRadius: 999,
            backgroundColor: 'rgba(168,85,247,0.25)',
            opacity: 0.6,
          }}
        />
        <Logo size={42} color="#fff" />
        <Text
          style={{
            marginTop: 14,
            fontSize: 11,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.55)',
            fontWeight: '500',
          }}
        >
          Developer Portal
        </Text>
        <Text
          style={{
            marginTop: 60,
            fontStyle: 'italic',
            fontSize: 17,
            color: 'rgba(255,255,255,0.78)',
            textAlign: 'center',
            lineHeight: 24,
            maxWidth: 280,
            letterSpacing: -0.2,
          }}
        >
          List, fund, and manage your Nigerian real estate projects with verified diaspora capital.
        </Text>
        <Text
          style={{
            position: 'absolute',
            bottom: insets.bottom + 36,
            color: 'rgba(255,255,255,0.4)',
            fontSize: 11,
            letterSpacing: 1.5,
          }}
        >
          v 2.1.4 · BUILD 2026.05
        </Text>
      </View>
    </Pressable>
  );
}
