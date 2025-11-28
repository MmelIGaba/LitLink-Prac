// src/screens/EventScreen.tsx
import React from 'react';
import { View, Text, ImageBackground, StyleSheet, ScrollView, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export function EventScreen({ route, navigation }: any) {
  const { id } = route.params;

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://source.unsplash.com/800x600/?festival,night' }}
        style={styles.hero}
        imageStyle={{ borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}
      >
        <LinearGradient colors={['rgba(0,0,0,0.7)', 'transparent']} style={styles.heroOverlay} />
        <View style={styles.heroText}>
          <Text style={styles.title}>AfroBeats Festival</Text>
          <Text style={styles.meta}>Melrose Arch • Tonight • 8PM</Text>
        </View>
      </ImageBackground>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎟️ Ticket Tiers</Text>
        <View style={styles.tier}>
          <Text style={styles.tierName}>General Admission</Text>
          <Text style={styles.tierPrice}>R250</Text>
        </View>
        <View style={styles.tier}>
          <Text style={styles.tierName}>VIP Lounge</Text>
          <Text style={styles.tierPrice}>R600</Text>
        </View>
        <Pressable style={styles.cta} onPress={() => navigation.navigate('Checkout')}>
          <Text style={styles.ctaText}>Buy Tickets</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🍹 Pre-order Menu</Text>
        <View style={styles.menuItem}>
          <Text style={styles.menuName}>Bucket of Budweiser</Text>
          <Text style={styles.menuPrice}>R300</Text>
        </View>
        <View style={styles.menuItem}>
          <Text style={styles.menuName}>Cocktail Tray</Text>
          <Text style={styles.menuPrice}>R180</Text>
        </View>
        <Pressable style={styles.cta} onPress={() => navigation.navigate('Checkout')}>
          <Text style={styles.ctaText}>Add to Cart</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🛡️ Safety Info</Text>
        <Text style={styles.safetyText}>✔ Host Verified</Text>
        <Text style={styles.safetyText}>✔ Security On-site</Text>
        <Text style={styles.safetyText}>✔ Emergency Contact Visible After Purchase</Text>
        <Text style={styles.safetyText}>✔ Opt-in Proximity Chat</Text>
        <Pressable style={styles.ctaOutline} onPress={() => navigation.navigate('Chat')}>
          <Text style={styles.ctaOutlineText}>Join Event Chat</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0F' },
  hero: { height: 280, justifyContent: 'flex-end' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  heroText: { padding: 16 },
  title: { color: '#F2F2F2', fontSize: 26, fontWeight: '800' },
  meta: { color: '#FFD166', fontWeight: '600', marginTop: 4 },
  section: { padding: 16 },
  sectionTitle: { color: '#F2F2F2', fontSize: 18, fontWeight: '700', marginBottom: 12 },
  tier: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  tierName: { color: '#F2F2F2', fontWeight: '600' },
  tierPrice: { color: '#FF3D75', fontWeight: '700' },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  menuName: { color: '#F2F2F2' },
  menuPrice: { color: '#FF3D75', fontWeight: '700' },
  safetyText: { color: '#A0A0B2', marginBottom: 4 },
  cta: {
    backgroundColor: '#FF3D75',
    paddingVertical: 14,
    borderRadius: 20,
    marginTop: 12,
    alignItems: 'center',
  },
  ctaText: { color: '#0A0A0F', fontWeight: '700', fontSize: 16 },
  ctaOutline: {
    borderColor: '#6C8CFF',
    borderWidth: 1,
    paddingVertical: 12,
    borderRadius: 20,
    marginTop: 12,
    alignItems: 'center',
  },
  ctaOutlineText: { color: '#6C8CFF', fontWeight: '600' },
});
