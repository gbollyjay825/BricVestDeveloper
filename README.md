# BricVest Developer · React Native mockups

Expo Router app implementing all 31 mock-up screens from the developer-portal handoff. Static UI only — no auth, network calls, or persistence.

## Run

```bash
npm install
npx expo start
```

Then press `i` for iOS Simulator, `a` for Android, or `w` for web.

## Where things are

- `app/index.tsx` — directory of every screen (start here)
- `app/auth/*` — splash, register, login
- `app/kyb/*` — 5-step developer KYB
- `app/(tabs)/*` — bottom-tab screens (Overview, Properties, Funding, Payouts, Profile)
- `app/properties/*` — detail, create wizard, milestone update
- `app/property-kyc/*` — 6-step per-listing KYC
- `app/payouts/*` — distribution detail + create
- `app/settings/*` — team + security
- `app/notifications.tsx`, `app/investors.tsx`, `app/analytics.tsx` — drill-down screens

## Design tokens

- `theme/tokens.ts` — palette (Indigo default), semantic colors, radius, spacing
- `lib/mockData.ts` — DEV_PROFILE, DEV_PROJECTS, DIRECTORS, etc.
- `lib/format.ts` — `fmt.ngn`, `fmt.ngnShort`, etc.

## Shared components

All in `components/` — `Screen`, `Card`, `Btn`, `Pill`, `Tabs`, `Avatar`, `Progress`, `Spark`, `Icons`, `DocRow`, `FundingMeter`, `StatCard`, `StatusBadge`, `PropertyRowCard`, `DevHeader`, `DevTabBar`, plus form primitives (`Input`, `Picker`, `Textarea`, `StepBar`, `CheckChip`).

## Tech

Expo SDK 52 · expo-router 4 · TypeScript · react-native-svg · react-native-safe-area-context.
