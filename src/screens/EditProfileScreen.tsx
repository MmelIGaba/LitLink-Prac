// src/screens/EditProfileScreen.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable } from 'react-native';
import { GradientButton } from "../ui/Button";

export function EditProfileScreen() {
  const [name, setName] = useState('Lerato Moletsane');
  const [username, setUsername] = useState('lerato_M');
  const [bio, setBio] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.header}>Edit Profile</Text>

      <Pressable style={styles.mediaButton}>
        <Text style={styles.mediaText}>Change photo</Text>
      </Pressable>
      <Pressable style={styles.mediaButton}>
        <Text style={styles.mediaText}>Add video</Text>
      </Pressable>

      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" placeholderTextColor="#666" />
      <TextInput style={styles.input} value={username} onChangeText={setUsername} placeholder="Username" placeholderTextColor="#666" />
      <TextInput style={styles.input} value={bio} onChangeText={setBio} placeholder="Bio" placeholderTextColor="#666" multiline />

      <Text style={styles.section}>Socials</Text>
      <TextInput style={styles.input} placeholder="TikTok" placeholderTextColor="#666" />
      <TextInput style={styles.input} placeholder="Instagram" placeholderTextColor="#666" />
      <TextInput style={styles.input} placeholder="YouTube" placeholderTextColor="#666" />

      <Text style={styles.section}>Security</Text>
      <Pressable style={styles.mediaButton}>
        <Text style={styles.mediaText}>Change password</Text>
      </Pressable>

      <GradientButton title="Save Changes" onPress={() => {}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1115' },
  header: { color: '#E6E9F2', fontSize: 22, fontWeight: '700', marginBottom: 16 },
  input: { backgroundColor: '#151821', color: '#E6E9F2', padding: 12, borderRadius: 12, marginBottom: 12 },
  mediaButton: { backgroundColor: '#232735', padding: 12, borderRadius: 12, marginBottom: 12 },
  mediaText: { color: '#6C8CFF', fontWeight: '600' },
  section: { color: '#E6E9F2', fontSize: 18, fontWeight: '700', marginVertical: 12 },
});
