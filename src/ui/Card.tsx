export function GlassCard({ children }: { children: ReactNode }) {
  return (
    <View style={{
      backgroundColor: 'rgba(18,18,26,0.8)',
      borderRadius: 20,
      padding: 16,
      borderWidth: 1,
      borderColor: '#2A2A3A',
      shadowColor: '#FF3D75',
      shadowOpacity: 0.3,
      shadowRadius: 12,
    }}>
      {children}
    </View>
  );
}
import React, { ReactNode } from 'react';
import { View } from 'react-native';