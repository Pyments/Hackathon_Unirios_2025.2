import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PaperProvider, ActivityIndicator } from "react-native-paper";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ThemeProvider, useAppTheme } from "@/contexts/ThemeContext";
import { StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

function AuthStack() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)/login" />
      <Stack.Screen name="(auth)/register" />
    </Stack>
  );
}

function MainAppStack() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(settings)" />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}

function LoadingScreen() {
  return (
    <Animated.View entering={FadeIn} style={styles.loadingContainer}>
      <ActivityIndicator size="large" />
    </Animated.View>
  );
}

function App() {
  const { currentTheme } = useAppTheme();
  const { user, loading } = useAuth();
  const queryClient = new QueryClient();
  return (
    <PaperProvider theme={currentTheme}>
      <QueryClientProvider client={queryClient}>
        {loading ? <LoadingScreen /> : user ? <MainAppStack /> : <AuthStack />}
        <StatusBar style="auto" />
      </QueryClientProvider>
    </PaperProvider>
  );
}

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider>
      <AuthProvider>
        <App />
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
