import { useFonts } from "expo-font";
import { router, Stack, useSegments } from "expo-router";

import { PaperProvider, ActivityIndicator } from "react-native-paper";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider, useAppTheme } from "@/contexts/ThemeContext";
import { StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { useEffect } from "react";

function AppContent() {
  const { currentTheme } = useAppTheme();
  const { user, loading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inMainGroup =
      segments[0] === "(tabs)" || segments[0] === "(settings)";
    if (user && inAuthGroup) {
      router.replace("/(tabs)");
    } else if (!user && inMainGroup) {
      router.replace("/(auth)");
    }
  }, [user, loading, segments]);

  return (
    <PaperProvider theme={currentTheme}>
      {loading ? (
        <Animated.View entering={FadeIn} style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
        </Animated.View>
      ) : user ? (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="(settings)" />
          <Stack.Screen name="+not-found" />
        </Stack>
      ) : (
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(auth)" />
        </Stack>
      )}
    </PaperProvider>
  );
}

export default function App() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
