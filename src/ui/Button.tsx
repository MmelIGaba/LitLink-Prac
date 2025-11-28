// ui/Button.tsx
import React from 'react';
import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
};
export function Button({ title, onPress, variant = 'primary', loading, disabled }: Props) {
  const v = styles[variant];
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        v,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      {loading ? <ActivityIndicator color="#E6E9F2" /> : <Text style={styles.text}>{title}</Text>}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: { height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: '#6C8CFF' },
  secondary: { backgroundColor: '#151821', borderWidth: 1, borderColor: '#2A2F3A' },
  ghost: { backgroundColor: 'transparent' },
  text: { color: '#E6E9F2', fontWeight: '600', fontSize: 16 },
  disabled: { opacity: 0.5 },
  pressed: { transform: [{ scale: 0.99 }] },
});
