import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Alert, Switch } from "react-native";
import {
  Text,
  Card,
  Button,
  useTheme,
  Divider,
  List,
  Avatar,
  Appbar,
} from "react-native-paper";
import { useAppTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/contexts/AuthContext";

export default function Settings() {
  const { themeMode, setThemeMode } = useAppTheme();
  const { logout } = useAuth();
  const theme = useTheme();

  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [vibrationEnabled, setVibrationEnabled] = useState(false);
  const [autoBackup, setAutoBackup] = useState(false);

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

  const handleAbout = () => {
    Alert.alert(
      "Sobre o Tranquili",
      "Versão 1.0.0\n\nUm aplicativo para promover bem-estar e tranquilidade em sua vida diária.\n\n© 2024 Tranquili Team",
      [{ text: "OK" }]
    );
  };

  const handleSupport = () => {
    Alert.alert(
      "Suporte",
      "Entre em contato conosco:\n\nEmail: suporte@tranquili.app\nTelefone: (11) 9999-9999",
      [{ text: "OK" }]
    );
  };

  const handlePrivacy = () => {
    Alert.alert(
      "Política de Privacidade",
      "Sua privacidade é importante para nós. Todos os dados são criptografados e armazenados com segurança.",
      [{ text: "OK" }]
    );
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Header Bar */}
      <Appbar.Header
        style={[
          styles.header,
          { backgroundColor: theme.colors.surface },
        ]}
        elevated
      >
        <Appbar.Content
          title="Configurações"
          titleStyle={[
            styles.headerTitle,
            { color: theme.colors.onSurface },
          ]}
        />
        <Avatar.Icon
          size={40}
          icon="cog"
          style={{
            backgroundColor: theme.colors.primary,
            marginRight: 8,
          }}
        />
      </Appbar.Header>

      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Theme Section */}
        <View style={styles.section}>
          <Card
            style={[
              styles.sectionCard,
              { backgroundColor: theme.colors.surface },
            ]}
            elevation={2}
          >
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { color: theme.colors.onSurface },
                  ]}
                >
                  🎨 Aparência
                </Text>
              </View>

              <View style={styles.themeContainer}>
                <Text
                  style={[
                    styles.themeLabel,
                    { color: theme.colors.onSurfaceVariant },
                  ]}
                >
                  Escolha o tema do aplicativo
                </Text>
                <View style={styles.themeButtonsRow}>
                  <Button
                    mode={themeMode === "light" ? "contained" : "outlined"}
                    onPress={() => setThemeMode("light")}
                    style={styles.themeButton}
                    icon="white-balance-sunny"
                    compact
                  >
                    Claro
                  </Button>
                  <Button
                    mode={themeMode === "dark" ? "contained" : "outlined"}
                    onPress={() => setThemeMode("dark")}
                    style={styles.themeButton}
                    icon="moon-waning-crescent"
                    compact
                  >
                    Escuro
                  </Button>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <Card
            style={[
              styles.sectionCard,
              { backgroundColor: theme.colors.surface },
            ]}
            elevation={2}
          >
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { color: theme.colors.onSurface },
                  ]}
                >
                  🔔 Notificações
                </Text>
              </View>

              <View style={styles.settingsList}>
                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Text
                      style={[
                        styles.settingTitle,
                        { color: theme.colors.onSurface },
                      ]}
                    >
                      Notificações Push
                    </Text>
                    <Text
                      style={[
                        styles.settingDescription,
                        { color: theme.colors.onSurfaceVariant },
                      ]}
                    >
                      Receba lembretes de atividades
                    </Text>
                  </View>
                  <Switch
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                    trackColor={{
                      false: theme.colors.outline,
                      true: theme.colors.primary,
                    }}
                    thumbColor={
                      notificationsEnabled
                        ? theme.colors.onPrimary
                        : theme.colors.onSurfaceVariant
                    }
                  />
                </View>

                <Divider style={{ marginVertical: 8 }} />

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Text
                      style={[
                        styles.settingTitle,
                        { color: theme.colors.onSurface },
                      ]}
                    >
                      Sons
                    </Text>
                    <Text
                      style={[
                        styles.settingDescription,
                        { color: theme.colors.onSurfaceVariant },
                      ]}
                    >
                      Sons de notificação
                    </Text>
                  </View>
                  <Switch
                    value={soundEnabled}
                    onValueChange={setSoundEnabled}
                    trackColor={{
                      false: theme.colors.outline,
                      true: theme.colors.primary,
                    }}
                    thumbColor={
                      soundEnabled
                        ? theme.colors.onPrimary
                        : theme.colors.onSurfaceVariant
                    }
                  />
                </View>

                <Divider style={{ marginVertical: 8 }} />

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Text
                      style={[
                        styles.settingTitle,
                        { color: theme.colors.onSurface },
                      ]}
                    >
                      Vibração
                    </Text>
                    <Text
                      style={[
                        styles.settingDescription,
                        { color: theme.colors.onSurfaceVariant },
                      ]}
                    >
                      Vibrar ao receber notificações
                    </Text>
                  </View>
                  <Switch
                    value={vibrationEnabled}
                    onValueChange={setVibrationEnabled}
                    trackColor={{
                      false: theme.colors.outline,
                      true: theme.colors.primary,
                    }}
                    thumbColor={
                      vibrationEnabled
                        ? theme.colors.onPrimary
                        : theme.colors.onSurfaceVariant
                    }
                  />
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Data & Privacy Section */}
        <View style={styles.section}>
          <Card
            style={[
              styles.sectionCard,
              { backgroundColor: theme.colors.surface },
            ]}
            elevation={2}
          >
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { color: theme.colors.onSurface },
                  ]}
                >
                  🔒 Dados & Privacidade
                </Text>
              </View>

              <View style={styles.settingsList}>
                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Text
                      style={[
                        styles.settingTitle,
                        { color: theme.colors.onSurface },
                      ]}
                    >
                      Backup Automático
                    </Text>
                    <Text
                      style={[
                        styles.settingDescription,
                        { color: theme.colors.onSurfaceVariant },
                      ]}
                    >
                      Salvar dados na nuvem
                    </Text>
                  </View>
                  <Switch
                    value={autoBackup}
                    onValueChange={setAutoBackup}
                    trackColor={{
                      false: theme.colors.outline,
                      true: theme.colors.primary,
                    }}
                    thumbColor={
                      autoBackup
                        ? theme.colors.onPrimary
                        : theme.colors.onSurfaceVariant
                    }
                  />
                </View>

                <Divider style={{ marginVertical: 8 }} />

                <List.Item
                  title="Política de Privacidade"
                  description="Como tratamos seus dados"
                  left={(props) => <List.Icon {...props} icon="shield-check" />}
                  right={(props) => <List.Icon {...props} icon="chevron-right" />}
                  onPress={handlePrivacy}
                  titleStyle={{ color: theme.colors.onSurface }}
                  descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                />
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Card
            style={[
              styles.sectionCard,
              { backgroundColor: theme.colors.surface },
            ]}
            elevation={2}
          >
            <Card.Content>
              <View style={styles.sectionHeader}>
                <Text
                  style={[
                    styles.sectionTitle,
                    { color: theme.colors.onSurface },
                  ]}
                >
                  ❓ Suporte & Informações
                </Text>
              </View>

              <View style={styles.settingsList}>
                <List.Item
                  title="Central de Ajuda"
                  description="Obtenha suporte técnico"
                  left={(props) => <List.Icon {...props} icon="help-circle" />}
                  right={(props) => <List.Icon {...props} icon="chevron-right" />}
                  onPress={handleSupport}
                  titleStyle={{ color: theme.colors.onSurface }}
                  descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                />

                <Divider style={{ marginVertical: 8 }} />

                <List.Item
                  title="Sobre o Aplicativo"
                  description="Versão e informações"
                  left={(props) => <List.Icon {...props} icon="information" />}
                  right={(props) => <List.Icon {...props} icon="chevron-right" />}
                  onPress={handleAbout}
                  titleStyle={{ color: theme.colors.onSurface }}
                  descriptionStyle={{ color: theme.colors.onSurfaceVariant }}
                />
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Logout Section */}
        <View style={styles.section}>
          <Card
            style={[
              styles.sectionCard,
              { backgroundColor: theme.colors.errorContainer },
            ]}
            elevation={2}
          >
            <Card.Content>
              <View style={styles.logoutContainer}>
                <Button
                  mode="contained"
                  onPress={handleLogout}
                  icon="logout"
                  buttonColor={theme.colors.error}
                  textColor={theme.colors.onError}
                  style={styles.logoutButton}
                >
                  Sair da Conta
                </Button>
                <Text
                  style={[
                    styles.logoutDescription,
                    { color: theme.colors.onErrorContainer },
                  ]}
                >
                  Você precisará fazer login novamente
                </Text>
              </View>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    elevation: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
  },
  contentContainer: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 16,
  },
  sectionCard: {
    borderRadius: 12,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  themeContainer: {
    gap: 12,
  },
  themeLabel: {
    fontSize: 14,
    marginBottom: 8,
  },
  themeButtonsRow: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
  },
  themeButton: {
    borderRadius: 20,
    minWidth: 100,
  },
  settingsList: {
    gap: 4,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    opacity: 0.7,
  },
  logoutContainer: {
    alignItems: "center",
    gap: 8,
  },
  logoutButton: {
    borderRadius: 12,
    paddingHorizontal: 20,
  },
  logoutDescription: {
    fontSize: 12,
    textAlign: "center",
    opacity: 0.8,
  },
  bottomSpacing: {
    height: 20,
  },
});
