import React from 'react';
import { Text as RNText, TextStyle, StyleProp } from 'react-native';
import { T } from '../theme/tokens';

export function Display({
  children,
  size = 44,
  weight = '600',
  serif = false,
  color,
  style,
}: {
  children: React.ReactNode;
  size?: number;
  weight?: TextStyle['fontWeight'];
  serif?: boolean;
  color?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <RNText
      style={[
        {
          fontSize: size,
          lineHeight: size * 1.05,
          fontWeight: weight,
          letterSpacing: serif ? -0.5 : -1.2,
          color: color || T.ink,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

export function Eyebrow({
  children,
  color,
  style,
}: {
  children: React.ReactNode;
  color?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <RNText
      style={[
        {
          fontSize: 10,
          textTransform: 'uppercase',
          letterSpacing: 1.5,
          color: color || T.ink50,
          fontWeight: '500',
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

export function Body({
  children,
  size = 14,
  weight = '400',
  color,
  style,
}: {
  children: React.ReactNode;
  size?: number;
  weight?: TextStyle['fontWeight'];
  color?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <RNText
      style={[
        {
          fontSize: size,
          fontWeight: weight,
          color: color || T.ink,
          lineHeight: size * 1.45,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

export function Mono({
  children,
  size = 12,
  color,
  style,
}: {
  children: React.ReactNode;
  size?: number;
  color?: string;
  style?: StyleProp<TextStyle>;
}) {
  return (
    <RNText
      style={[
        {
          fontSize: size,
          fontVariant: ['tabular-nums'],
          color: color || T.ink,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
