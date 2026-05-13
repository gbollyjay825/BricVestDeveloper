import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { T, palette } from '../theme/tokens';

type Tone = 'neutral' | 'success' | 'warn' | 'error' | 'brand' | 'brandSolid' | 'inkSolid';
type Size = 'xs' | 'sm';

const tones: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: '#F3F3F2', fg: T.ink70 },
  success: { bg: T.successBg, fg: T.success },
  warn: { bg: T.warnBg, fg: T.warn },
  error: { bg: T.errorBg, fg: T.error },
  brand: { bg: palette.p100, fg: palette.p700 },
  brandSolid: { bg: palette.p500, fg: '#fff' },
  inkSolid: { bg: T.ink, fg: '#fff' },
};

export function Pill({ children, tone = 'neutral', size = 'sm' }: { children: React.ReactNode; tone?: Tone; size?: Size }) {
  const t = tones[tone];
  const pad = size === 'xs' ? { paddingVertical: 2, paddingHorizontal: 8 } : { paddingVertical: 4, paddingHorizontal: 10 };
  const fs = size === 'xs' ? 10 : 11;
  return (
    <View style={[styles.pill, pad, { backgroundColor: t.bg }]}>
      <Text style={[styles.text, { color: t.fg, fontSize: fs }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
});
