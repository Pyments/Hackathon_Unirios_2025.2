import { Tabs } from 'expo-router';
import React from 'react';
import { StatusBar } from 'react-native';

export default function TabLayout() {
  return (
    <>
        <StatusBar backgroundColor={"#c58816ff"}/>
        <Tabs
        screenOptions={{
            headerShown: false,
            tabBarStyle: { display: "none" }
        }}>
        <Tabs.Screen
            name="login"
        />
        <Tabs.Screen
            name="register"
        />
        </Tabs>
    </>
  );
}
