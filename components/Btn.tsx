import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, View } from 'react-native';
import { T, palette } from '../theme/tokens';

type Variant = 'primary' | 'primaryDark' | 'secondary' | 'ghost' | 'ghostDark' | 'danger';
type Size = 'xs' | 'sm' | 'md' | 'lg';

const variants: Record<Variant, { bg: string; fg: string; border: string }> = {
  primary: { bg: palette.p500, fg: '#fff', border: 'transparent' },
  primaryDark: { bg: T.ink, fg: '#fff', border: 'transparent' },
  secondary: { bg: '#fff', fg: T.ink, border: T.ink15 },
  ghost: { bg: 'transparent', fg: palette.p600, border: 'transparent' },
  ghostDark: { bg: 'rgba(255,255,255,0.12)', fg: '#fff', border: 'rgba(255,255,255,0.18)' },
  danger: { bg: '#fff', fg: T.error, border: '#FECACA' },
};

const sizes: Record<Size, { h: number; fs: number; px: number; r: number }> = {
  md: { h: 52, fs: 16, px: 20, r: 16 },
  sm: { h: 40, fs: 14, px: 14, r: 12 },
  xs: { h: 30, fs: 12, px: 10, r: 9 },
  lg: { h: 56, fs: 17, px: 24, r: 18 },
};

export function Btn({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  onPress,
  full = true,
  style,
  textStyle,
}: {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  onPress?: () => void;
  full?: boolean;
  style?: ViewStyle;
  textStyle?: any;
}) {
  const v = variants[variant];
  const s = sizes[size];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btn,
        {
          height: s.h,
          paddingHorizontal: s.px,
          borderRadius: s.r,
          backgroundColor: v.bg,
          borderColor: v.border,
          width: full ? '100%' : 'auto',
          opacity: pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {icon ? <View style={{ marginRight: 8 }}>{icon}</View> : null}
      <Text style={[styles.text, { color: v.fg, fontSize: s.fs }, textStyle]}>{children}</Text>
      {iconRight ? <View style={{ marginLeft: 8 }}>{iconRight}</View> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  text: {
    fontWeight: '600',
    letterSpacing: -0.2,
  },
});
