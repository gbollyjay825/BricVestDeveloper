import React from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { T, palette } from '../theme/tokens';
import { Card } from '../components/Card';
import { Display, Eyebrow } from '../components/Text';
import { Logo } from '../components/Logo';
import { Icons } from '../components/Icons';
import { Pill } from '../components/Pill';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Entry = { path: string; title: string; sub: string };

const FLOWS: { eyebrow: string; entries: Entry[] }[] = [
  {
    eyebrow: 'Auth & developer KYB',
    entries: [
      { path: '/auth/splash', title: 'Splash', sub: 'Developer portal · dark intro' },
      { path: '/auth/register', title: 'Register', sub: 'Company account creation' },
      { path: '/auth/login', title: 'Login', sub: 'Welcome back · Face ID' },
      { path: '/kyb/intro', title: 'KYB intro', sub: 'What you will need · 12 min' },
      { path: '/kyb/company', title: 'Company info', sub: 'Legal name, RC, TIN, address' },
      { path: '/kyb/directors', title: 'Directors', sub: 'BVN + selfie · >5% rule' },
      { path: '/kyb/documents', title: 'Documents', sub: 'CAC · MEMART · REDAN · tax' },
      { path: '/kyb/financials', title: 'Financials', sub: 'Revenue · payout bank · audits' },
      { path: '/kyb/status', title: 'KYB status', sub: 'Under review · 75%' },
    ],
  },
  {
    eyebrow: 'Dashboard',
    entries: [
      { path: '/(tabs)/home', title: 'Overview', sub: 'Hero, actions, active properties' },
      { path: '/notifications', title: 'Notifications', sub: 'Actions · Updates · All' },
      { path: '/(tabs)/funding', title: 'Funding', sub: 'Inflow, currency split, pipeline' },
      { path: '/investors', title: 'Investors', sub: 'NDPR-compliant cap table' },
      { path: '/analytics', title: 'Analytics', sub: 'Avg ticket · geography · days' },
    ],
  },
  {
    eyebrow: 'Properties',
    entries: [
      { path: '/(tabs)/properties', title: 'Properties list', sub: 'Status filter chips' },
      { path: '/properties/detail', title: 'Manage property', sub: 'Funding · build · docs' },
      { path: '/properties/create', title: 'Create property', sub: '6-section wizard' },
      { path: '/properties/milestone', title: 'Milestone update', sub: 'Photo evidence · sign-off' },
    ],
  },
  {
    eyebrow: 'Property KYC',
    entries: [
      { path: '/property-kyc/title', title: 'Land title', sub: 'C of O · deed' },
      { path: '/property-kyc/survey', title: 'Survey & valuation', sub: 'NIESV verified' },
      { path: '/property-kyc/plan', title: 'Building plan', sub: 'LASBCA · EIA · SCC' },
      { path: '/property-kyc/financial', title: 'Financial model', sub: 'ROI projection' },
      { path: '/property-kyc/escrow', title: 'Escrow setup', sub: 'Paystack custodial' },
      { path: '/property-kyc/status', title: 'Status', sub: 'In review · 6 steps' },
    ],
  },
  {
    eyebrow: 'Distributions',
    entries: [
      { path: '/(tabs)/payouts', title: 'Payouts list', sub: 'Active · history' },
      { path: '/payouts/detail', title: 'Distribution detail', sub: 'Breakdown · top investors' },
      { path: '/payouts/create', title: 'New distribution', sub: 'Upload rent roll' },
    ],
  },
  {
    eyebrow: 'Profile & settings',
    entries: [
      { path: '/(tabs)/profile', title: 'Profile', sub: 'Company hero · sections' },
      { path: '/settings/team', title: 'Team', sub: '4 of 8 seats · roles' },
      { path: '/settings/security', title: 'Security', sub: '2FA · sessions' },
    ],
  },
];

export default function Index() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <View style={{ flex: 1, backgroundColor: T.bg }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingTop: insets.top + 16, paddingBottom: insets.bottom + 32 }}>
        <Logo size={26} />
        <Display size={28} style={{ marginTop: 18 }}>
          Developer mockups
        </Display>
        <Text style={{ fontSize: 13, color: T.ink50, marginTop: 6, lineHeight: 20 }}>
          31 screens across 6 flows. Tap any entry to preview. Indigo palette is the developer-default theme.
        </Text>
        <View style={{ flexDirection: 'row', gap: 6, marginTop: 12 }}>
          <Pill tone="brandSolid">v 2.1.4</Pill>
          <Pill tone="neutral">BUILD 2026.05</Pill>
        </View>

        {FLOWS.map((f, fi) => (
          <View key={fi} style={{ marginTop: 28 }}>
            <Eyebrow>{f.eyebrow}</Eyebrow>
            <Card pad={0} style={{ marginTop: 10, overflow: 'hidden' }}>
              {f.entries.map((e, i) => (
                <Pressable
                  key={e.path}
                  onPress={() => router.push(e.path as any)}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 14,
                    paddingHorizontal: 16,
                    borderBottomWidth: i < f.entries.length - 1 ? 1 : 0,
                    borderBottomColor: T.hairline,
                    backgroundColor: pressed ? '#FAFAF7' : '#fff',
                  })}
                >
                  <View
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 8,
                      backgroundColor: palette.p50,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                    }}
                  >
                    <Text style={{ fontSize: 11, fontWeight: '700', color: palette.p600 }}>
                      {String(i + 1).padStart(2, '0')}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: T.ink, letterSpacing: -0.2 }}>{e.title}</Text>
                    <Text style={{ fontSize: 11, color: T.ink50, marginTop: 2 }}>{e.sub}</Text>
                  </View>
                  <Icons.chevR size={16} color={T.ink50} />
                </Pressable>
              ))}
            </Card>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
