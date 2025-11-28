// src/screens/ProfileScreen.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, FlatList, Pressable } from 'react-native';
import { GradientButton } from '../ui/Button';

const dummyMemories = [
  'https://source.unsplash.com/random/300x300?party',
  'https://source.unsplash.com/random/301x301?club',
  'https://source.unsplash.com/random/302x302?event',
  'https://source.unsplash.com/random/303x303?friends',
  'https://source.unsplash.com/random/304x304?nightlife',
  'https://source.unsplash.com/random/305x305?music',
];

export function ProfileScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }} style={styles.avatar} />
      <Text style={styles.name}>Lerato Moletsane</Text>
      <Text style={styles.username}>@lerato_M</Text>

      <View style={styles.statsRow}>
        <Text style={styles.stat}>2 Following</Text>
        <Text style={styles.stat}>23 Followers</Text>
        <Text style={styles.stat}>12 Events</Text>
      </View>

      <GradientButton title="Edit Profile" onPress={() => navigation.navigate('EditProfile')} />

      <Text style={styles.sectionTitle}>Memories</Text>
      <FlatList
        data={dummyMemories}
        numColumns={3}
        keyExtractor={(uri, i) => `${uri}-${i}`}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.memoryImage} />
        )}
        contentContainerStyle={styles.memoryGrid}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1115', padding: 16 },
  avatar: { width: 100, height: 100, borderRadius: 50, alignSelf: 'center', marginBottom: 12 },
  name: { color: '#E6E9F2', fontSize: 20, fontWeight: '700', textAlign: 'center' },
  username: { color: '#9AA1B4', textAlign: 'center', marginBottom: 12 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  stat: { color: '#E6E9F2', fontWeight: '600' },
  sectionTitle: { color: '#E6E9F2', fontSize: 18, fontWeight: '700', marginVertical: 12 },
  memoryGrid: { gap: 8 },
  memoryImage: { width: 100, height: 100, borderRadius: 12, margin: 4 },
});
