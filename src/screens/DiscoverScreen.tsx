// src/screens/DiscoverScreen.tsx
import React from 'react';
import { View, Text, ImageBackground, StyleSheet, FlatList, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const events = [
  {
    id: '1',
    title: 'AfroBeats Festival',
    venue: 'Melrose Arch',
    time: 'Tonight • 8PM',
    image: 'https://source.unsplash.com/600x400/?concert,night',
    price: 'R250',
  },
  {
    id: '2',
    title: 'Neon Jungle Party',
    venue: 'Rosebank Rooftop',
    time: 'Sat • 9PM',
    image: 'https://source.unsplash.com/601x401/?party,club',
    price: 'R180',
  },
  {
    id: '3',
    title: 'Sundowner Sessions',
    venue: 'Sandton SkyBar',
    time: 'Sun • 5PM',
    image: 'https://source.unsplash.com/602x402/?sunset,bar',
    price: 'Free',
  },
];

export function DiscoverScreen({ navigation }: any) {
  const renderItem = ({ item }: any) => (
    <Pressable onPress={() => navigation.navigate('Event', { id: item.id })} style={styles.card}>
      <ImageBackground source={{ uri: item.image }} style={styles.image} imageStyle={{ borderRadius: 20 }}>
        <LinearGradient colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.2)']} style={styles.overlay} />
        <View style={styles.textWrap}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.meta}>{item.venue} • {item.time}</Text>
          <View style={styles.priceTag}>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        </View>
      </ImageBackground>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome to Discover 🎉</Text>
      <Text style={styles.sub}>Find events, parties, and clubs near you.</Text>
      <FlatList
        data={events}
        keyExtractor={(e) => e.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 16 }}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F', paddingHorizontal: 16 },
  header: { color: '#F2F2F2', fontSize: 24, fontWeight: '700', marginTop: 16 },
  sub: { color: '#A0A0B2', marginBottom: 16 },
  card: { borderRadius: 20, overflow: 'hidden' },
  image: { height: 220, justifyContent: 'flex-end' },
  overlay: { ...StyleSheet.absoluteFillObject, borderRadius: 20 },
  textWrap: { padding: 16 },
  title: { color: '#F2F2F2', fontSize: 20, fontWeight: '700' },
  meta: { color: '#FFD166', fontWeight: '600', marginTop: 4 },
  priceTag: {
    backgroundColor: '#FF3D75',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 8,
  },
  price: { color: '#0A0A0F', fontWeight: '700' },
});
