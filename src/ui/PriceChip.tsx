// ui/PriceChip.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export function PriceChip({ price, label }: { price: string; label?: string }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.price}>{price}</Text>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 8, alignItems: 'center', backgroundColor: '#0F1115', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#232735' },
  price: { color: '#E6E9F2', fontWeight: '700' },
  label: { color: '#6C8CFF', fontWeight: '600' },
});
