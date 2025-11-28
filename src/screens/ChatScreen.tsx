import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Event Chat 💬</Text>
      <Text style={styles.sub}>Talk to people interested in the same events.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F1115' },
  title: { color: '#E6E9F2', fontSize: 22, fontWeight: '700' },
  sub: { color: '#9AA1B4', marginTop: 8 },
});
