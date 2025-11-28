// screens/CheckoutScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export function CheckoutScreen({ route, navigation }: any) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const next = async () => {
    if (step === 3) {
      setLoading(true);
      // invoke payment
      setTimeout(() => {
        setLoading(false);
        navigation.replace('Confirmation', { orderId: 'ABC123' });
      }, 800);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Checkout</Text>
      <Card>
        {step === 1 && <Text style={styles.copy}>Review items, fees, and refund policy.</Text>}
        {step === 2 && <Text style={styles.copy}>Select payment method. Secured by bank-level encryption.</Text>}
        {step === 3 && <Text style={styles.copy}>Confirm and pay.</Text>}
        <Button title={step === 3 ? 'Pay now' : 'Continue'} onPress={next} loading={loading} />
      </Card>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F1115', padding: 16 },
  header: { color: '#E6E9F2', fontSize: 22, fontWeight: '700', marginBottom: 12 },
  copy: { color: '#9AA1B4', marginBottom: 12 },
});
