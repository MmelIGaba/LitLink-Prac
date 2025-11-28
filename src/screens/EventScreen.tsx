// screens/EventScreen.tsx
import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { PriceChip } from '../ui/PriceChip';

export function EventScreen({ route, navigation }: any) {
  const { id } = route.params;
  // fetch event detail by id
  const [qty, setQty] = useState(1);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Image source={{ uri: 'https://picsum.photos/800/400' }} style={styles.hero} />
      <View style={styles.row}>
        <Text style={styles.title}>Event Title</Text>
        <Text style={styles.badge}>Verified</Text>
      </View>
      <Text style={styles.meta}>Club XYZ • Sandton • Tonight 20:00</Text>

      <Card>
        <Text style={styles.sectionTitle}>Tickets</Text>
        <View style={styles.ticketRow}>
          <Text style={styles.ticketName}>General Admission</Text>
          <PriceChip price="R150" />
        </View>
        <View style={styles.ticketRow}>
          <Text style={styles.ticketName}>VIP</Text>
          <PriceChip price="R400" />
        </View>
        <Button title="Select tickets" onPress={() => navigation.navigate('Checkout', { type: 'ticket', eventId: id })} />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Pre-order menu</Text>
        <View style={styles.menuRow}>
          <Text style={styles.menuItem}>Bucket of drinks</Text>
          <PriceChip price="R300" />
        </View>
        <Button title="Add to cart" onPress={() => navigation.navigate('Cart')} />
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Safety</Text>
        <Text style={styles.safetyCopy}>Host verified • Security on-site • Emergency contact visible after purchase • Opt-in proximity chat</Text>
        <Button title="Join event chat" onPress={() => navigation.navigate('Chat', { eventId: id })} />
      </Card>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1115' },
  hero: { height: 220, borderRadius: 16, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: '#E6E9F2', fontSize: 22, fontWeight: '700' },
  badge: { color: '#36C28D', fontWeight: '600' },
  meta: { color: '#9AA1B4', marginVertical: 8 },
  sectionTitle: { color: '#E6E9F2', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  ticketRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  ticketName: { color: '#E6E9F2', fontWeight: '600' },
  menuRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 8 },
  menuItem: { color: '#E6E9F2' },
  safetyCopy: { color: '#9AA1B4', marginVertical: 8 },
});
