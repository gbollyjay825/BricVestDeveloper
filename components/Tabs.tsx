import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { T } from '../theme/tokens';

type Item = { id: string; label: string };

export function Tabs({
  items,
  value,
  onChange,
  style,
}: {
  items: Item[];
  value?: string;
  onChange?: (id: string) => void;
  style?: ViewStyle;
}) {
  const [internal, setInternal] = useState(items[0]?.id);
  const active = value ?? internal;
  return (
    <View style={[styles.wrap, style]}>
      {items.map((it) => {
        const on = it.id === active;
        return (
          <Pressable
            key={it.id}
            onPress={() => {
              setInternal(it.id);
              onChange?.(it.id);
            }}
            style={[styles.item, on && styles.itemOn]}
          >
            <Text style={[styles.label, on && styles.labelOn]}>{it.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    gap: 4,
    padding: 4,
    backgroundColor: '#F3F1ED',
    borderRadius: 12,
  },
  item: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 9,
    alignItems: 'center',
  },
  itemOn: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 1,
  },
  label: { fontSize: 13, fontWeight: '600', color: T.ink50, letterSpacing: -0.1 },
  labelOn: { color: T.ink },
});
