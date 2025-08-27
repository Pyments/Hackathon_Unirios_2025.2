import { useAppTheme } from "@/contexts/ThemeContext";
import { View, StyleSheet, ScrollView, Alert } from "react-native";
import { Button } from "react-native-paper";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useAuth } from "@/contexts/AuthContext";

export default function Settings() {
  const { themeMode, setThemeMode } = useAppTheme();

  const { logout } = useAuth();
  const handleLogout = () => {
    Alert.alert("Sair", "Tem certeza que deseja sair da sua conta?", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Sair",
        style: "destructive",
        onPress: async () => {
          try {
            await logout();
          } catch (error) {
            console.error("Error logging out:", error);
            Alert.alert("Erro", "Não foi possível sair da conta");
          }
        },
      },
    ]);
  };
  return (
    <ScrollView style={{}} showsVerticalScrollIndicator={false}>
      <Animated.View entering={FadeInDown.delay(500).springify()}>
        <View style={styles.themeButtonsRow}>
          <Button
            mode={themeMode === "light" ? "contained" : "outlined"}
            onPress={() => setThemeMode("light")}
            style={styles.themeButton}
            compact
          >
            Light
          </Button>
          <Button
            mode={themeMode === "dark" ? "contained" : "outlined"}
            onPress={() => setThemeMode("dark")}
            style={styles.themeButton}
            compact
          >
            Dark
          </Button>
        </View>
        <View>
          <Button onPress={() => handleLogout()}>Logout</Button>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  themeButtonsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  themeButton: {
    borderRadius: 20,
  },
  toggleButton: {
    borderRadius: 12,
    marginTop: 8,
  },
});
