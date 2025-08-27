import { Tabs } from "expo-router";
import React from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Image } from "react-native";
import { IconSymbol } from "@/components/ui/IconSymbol";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        tabBarActiveTintColor: "#f0b40fff",
        // tabBarBadgeStyle: {backgroundColor: "#000000"},
        headerShown: false,
        // tabBarButton: HapticTab,
        // tabBarBackground: () => <View style={{backgroundColor: "#f0b40fff", flex: 1}}></View>,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          title: "Atividades",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="smile-o" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          title: "Grupos",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={24} name="group" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="scores"
        options={{
          title: "Pontuações",
          tabBarIcon: ({ color }) => (
            <Image
              source={{
                uri: "https://pics.freeicons.io/uploads/icons/png/7032008891680189658-512.png",
              }}
              style={{ width: 24, height: 24, tintColor: color && color }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color }) => (
            <Image
              source={{
                uri: "https://pics.freeicons.io/uploads/icons/png/19064913241674317856-512.png",
              }}
              style={{ width: 24, height: 24, tintColor: color && color }}
            />
          ),
        }}
      />
    </Tabs>
  );
}
