// screens/SafetyCenterScreen.tsx
import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function SafetyCenterScreen() {
  const [visible, setVisible] = useState(false);
  const [checkin, setCheckin] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Safety center</Text>
      <Card>
        <View style={styles.row}>
          <Text style={styles.label}>Proximity visibility</Text>
          <Switch value={visible} onValueChange={setVisible} />
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Check-in timer</Text>
          <Switch value={checkin} onValueChange={setCheckin} />
        </View>
        <Button title="Set meetup point" onPress={() => {}} />
      </Card>
      <Card>
        <Text style={styles.sub}>Emergency contact</Text>
        <Text style={styles.copy}>Visible to staff after ticket purchase.</Text>
        <Button title="Update contact" onPress={() => {}} />
      </Card>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1115', padding: 16 },
  header: { color: '#E6E9F2', fontSize: 22, fontWeight: '700', marginBottom: 12 },
  label: { color: '#E6E9F2' },
  sub: { color: '#E6E9F2', fontWeight: '700', marginBottom: 8 },
  copy: { color: '#9AA1B4' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
});
