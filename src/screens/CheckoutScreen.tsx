import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function CheckoutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout 💳</Text>
      <Text style={styles.sub}>Secure payments for tickets, food, and drinks.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F1115' },
  title: { color: '#E6E9F2', fontSize: 22, fontWeight: '700' },
  sub: { color: '#9AA1B4', marginTop: 8 },
});
