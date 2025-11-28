// screens/DiscoverScreen.tsx
import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, Pressable } from 'react-native';
import { Card } from '../ui/Card';
import { PriceChip } from '../ui/PriceChip';
import { Button } from '../ui/Button';

type Event = {
  id: string;
  title: string;
  venue: string;
  startsAt: string;
  distanceKm: number;
  thumbnail: string;
  lowestPrice: string;
  verified: boolean;
  rating: number;
};

export function DiscoverScreen({ navigation }: any) {
  const data: Event[] = []; // fetched via query layer

  const renderItem = ({ item }: { item: Event }) => (
    <Pressable onPress={() => navigation.navigate('Event', { id: item.id })}>
      <Card>
        <Image source={{ uri: item.thumbnail }} style={styles.image} />
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
          {item.verified && <Text style={styles.badge}>Verified</Text>}
        </View>
        <Text style={styles.meta}>{item.venue} • {item.distanceKm.toFixed(1)} km • {item.startsAt}</Text>
        <View style={styles.rowSpace}>
          <PriceChip price={item.lowestPrice} label="from" />
          <Button title="Buy" onPress={() => navigation.navigate('Event', { id: item.id })} />
        </View>
      </Card>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Discover</Text>
      <FlatList
        data={data}
        keyExtractor={(e) => e.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        contentContainerStyle={{ padding: 16 }}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1115' },
  header: { color: '#E6E9F2', fontSize: 24, fontWeight: '700', paddingHorizontal: 16, paddingTop: 12 },
  image: { height: 160, borderRadius: 12, marginBottom: 12 },
  title: { color: '#E6E9F2', fontSize: 18, fontWeight: '700' },
  meta: { color: '#9AA1B4', marginVertical: 8 },
  badge: { color: '#36C28D', fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowSpace: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
