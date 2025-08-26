import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Text, Card, Button, Avatar, Divider, List } from "react-native-paper";
import { router } from "expo-router";
import Animated, {
  FadeInDown,
  FadeInUp,
  SlideInLeft,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from "react-native-reanimated";
import { useAuth } from "@/contexts/AuthContext";

const AnimatedCard = Animated.createAnimatedComponent(Card);
const AnimatedButton = Animated.createAnimatedComponent(Button);

export default function HomeScreen() {
  const { user, signOut } = useAuth();

  const buttonScale = useSharedValue(1);

  const animatedButtonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  const handleSignOut = async () => {
    buttonScale.value = withSequence(withSpring(0.95), withSpring(1));

    try {
      await signOut();
      router.replace("/(auth)/login");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };


  return <ScrollView></ScrollView>;
}
