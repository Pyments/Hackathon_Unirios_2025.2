import { router } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Avatar, Button, Surface, Text, useTheme } from "react-native-paper";
import Animated, {
  FadeInDown,
  FadeInUp,
  SlideInRight,
} from "react-native-reanimated";

const AnimatedSurface = Animated.createAnimatedComponent(Surface);

export default function ProfileScreen() {
  const theme = useTheme();

  const user = {
    name: "Eduardo Silva Pimenta 🩴",
    email: "edu.pimenta@gmail.com",
    avatar: "",
    location: "Paulo Afonso, BA",
    bio: "Apaixonado por bem-estar e flip flops 🩴🩴. Sempre em busca de equilíbrio entre trabalho e vida pessoal.",
  };

  const stats = [
    { label: "Sequência Atual", value: "35", unit: "dias", icon: "🔥" },
    { label: "Total de Pontos", value: "1,250", unit: "pts", icon: "⭐" },
    { label: "Atividades Concluídas", value: "127", unit: "", icon: "✅" },
    { label: "Grupos Ativos", value: "3", unit: "", icon: "👥" },
  ];

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeInUp.delay(200).springify()}
          style={styles.profileHeader}
        >
          <AnimatedSurface
            style={[
              styles.profileCard,
              { backgroundColor: theme.colors.surfaceVariant },
            ]}
            elevation={2}
          >
            <View style={styles.profileContent}>
              <View style={styles.avatarSection}>
                <Avatar.Image
                  size={80}
                  source={{ uri: user.avatar }}
                  style={styles.avatar}
                />
                <View style={styles.userInfo}>
                  <Text
                    style={[
                      styles.userName,
                      { color: theme.colors.onSurfaceVariant },
                    ]}
                  >
                    {user.name}
                  </Text>
                  <Text
                    style={[styles.userEmail, { color: theme.colors.outline }]}
                  >
                    {user.email}
                  </Text>
                  <Text
                    style={[
                      styles.userDetails,
                      { color: theme.colors.outline },
                    ]}
                  >
                    📍 {user.location}
                  </Text>
                </View>
              </View>

              <Text
                style={[
                  styles.userBio,
                  { color: theme.colors.onSurfaceVariant },
                ]}
              >
                {user.bio}
              </Text>

              <View style={styles.profileActions}>
                <Button
                  mode="outlined"
                  onPress={() => router.push("/(settings)")}
                  style={styles.settingsButton}
                >
                  Configurações
                </Button>
              </View>
            </View>
          </AnimatedSurface>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(400).springify()}
          style={styles.statsSection}
        >
          <Text
            style={[styles.sectionTitle, { color: theme.colors.onBackground }]}
          >
            Suas Estatísticas
          </Text>

          <View style={styles.statsGrid}>
            {stats.map((stat, index) => (
              <Animated.View
                key={stat.label}
                entering={SlideInRight.delay(index * 100).springify()}
                style={styles.statItem}
              >
                <AnimatedSurface
                  style={[
                    styles.statCard,
                    { backgroundColor: theme.colors.primaryContainer },
                  ]}
                  elevation={1}
                >
                  <Text
                    style={[styles.statIcon, { color: theme.colors.primary }]}
                  >
                    {stat.icon}
                  </Text>
                  <Text
                    style={[
                      styles.statValue,
                      { color: theme.colors.onPrimaryContainer },
                    ]}
                  >
                    {stat.value}
                  </Text>
                  <Text
                    style={[
                      styles.statUnit,
                      { color: theme.colors.onPrimaryContainer },
                    ]}
                  >
                    {stat.unit}
                  </Text>
                  <Text
                    style={[styles.statLabel, { color: theme.colors.outline }]}
                  >
                    {stat.label}
                  </Text>
                </AnimatedSurface>
              </Animated.View>
            ))}
          </View>
        </Animated.View>
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 14,
  },
  contentContainer: {
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  profileHeader: {
    marginBottom: 30,
  },
  profileCard: {
    borderRadius: 16,
    padding: 24,
  },
  profileContent: {
    alignItems: "center",
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: {
    marginBottom: 12,
  },
  userInfo: {
    alignItems: "center",
  },
  userName: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    marginBottom: 4,
  },
  userDetails: {
    fontSize: 14,
    textAlign: "center",
  },
  userBio: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },
  profileActions: {
    flexDirection: "row",
    gap: 12,
  },
  editButton: {
    flex: 1,
  },
  settingsButton: {
    flex: 1,
  },
  statsSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  statItem: {
    width: "48%",
  },
  statCard: {
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 2,
  },
  statUnit: {
    fontSize: 12,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: "center",
  },
  achievementsSection: {
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  viewAllText: {
    fontSize: 14,
    fontWeight: "600",
  },
  achievementsContainer: {
    gap: 12,
  },
  achievementCard: {
    borderRadius: 8,
  },
  achievementContent: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  achievementRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.05)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  achievementEmoji: {
    fontSize: 20,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  achievementDescription: {
    fontSize: 14,
  },
  achievementDate: {
    fontSize: 12,
  },
  quickActionsSection: {
    marginBottom: 30,
  },
  quickActionsCard: {
    borderRadius: 12,
  },
  quickActionsContent: {
    paddingVertical: 8,
  },
  quickAction: {
    paddingVertical: 12,
  },
  quickActionText: {
    fontSize: 16,
  },
  bottomSpacing: {
    height: 20,
  },
});
