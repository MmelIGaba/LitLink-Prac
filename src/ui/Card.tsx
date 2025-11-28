// ui/Card.tsx
import React, { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
export function Card({ children }: { children: ReactNode }) {
  return <View style={styles.card}>{children}</View>;
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#151821',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#232735',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
});
