import { Stack } from "expo-router";
import React from "react";
import { StatusBar } from "react-native";

export default function AuthLayout() {
  return (
    <>
      <StatusBar backgroundColor={"#c58816ff"} />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
      </Stack>
    </>
  );
}
