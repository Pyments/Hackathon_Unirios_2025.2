import { useEffect } from 'react';
import { ActivityIndicator } from 'react-native-paper';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function Index() {
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }
  }, [user, loading]);

  return (
    <Animated.View 
      entering={FadeIn}
      style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}
    >
      <ActivityIndicator size="large" />
    </Animated.View>
  );
}
