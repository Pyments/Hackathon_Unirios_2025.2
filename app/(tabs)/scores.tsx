import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Card, useTheme } from "react-native-paper";
import Animated, { FadeInDown } from "react-native-reanimated";

const AnimatedCard = Animated.createAnimatedComponent(Card);

export default function ScoresScreen() {
  const theme = useTheme();

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Animated.View entering={FadeInDown.delay(200).springify()}>
        <AnimatedCard style={styles.card} mode="contained">
          <Card.Content style={styles.content}>
            <Text
              variant="headlineMedium"
              style={[styles.title, { color: theme.colors.onSurface }]}
            >
              Pontuações
            </Text>
            <Text
              variant="bodyLarge"
              style={[
                styles.subtitle,
                { color: theme.colors.onSurfaceVariant },
              ]}
            >
              Acompanhe seu progresso e rankings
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
