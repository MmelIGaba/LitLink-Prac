// ui/Button.tsx
import { Text } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';

export function GradientButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={{ borderRadius: 24, overflow: 'hidden' }}>
      <LinearGradient
        colors={['#FF3D75', '#FFD166']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={{ paddingVertical: 14, paddingHorizontal: 24, borderRadius: 24 }}
      >
        <Text style={{ color: '#0A0A0F', fontWeight: '700', fontSize: 16, textAlign: 'center' }}>{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}
