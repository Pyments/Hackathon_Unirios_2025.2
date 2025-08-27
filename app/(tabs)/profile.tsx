import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Text, Card, useTheme } from "react-native-paper";
import Animated, { FadeInDown } from "react-native-reanimated";
import { router } from "expo-router";

const AnimatedCard = Animated.createAnimatedComponent(Card);

export default function ProfileScreen() {
  const theme = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <TouchableOpacity onPress={() => router.push("/(settings)")}>
        <Text>Settings</Text>
      </TouchableOpacity>
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <AnimatedCard style={styles.card} mode="contained">
          <Card.Content style={styles.content}>
            <Text
              variant="headlineMedium"
              style={[styles.title, { color: theme.colors.onSurface }]}
            >
              Perfil
            </Text>
            <Text
              variant="bodyLarge"
              style={[
                styles.subtitle,
                { color: theme.colors.onSurfaceVariant },
              ]}
            >
              Gerencie suas informações pessoais
            </Text>
          </Card.Content>
        </AnimatedCard>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  card: {
    borderRadius: 16,
  },
  content: {
    padding: 32,
    alignItems: "center",
  },
  title: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    textAlign: "center",
  },
});
