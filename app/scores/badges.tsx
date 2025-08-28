import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import {
  Text,
  Card,
  Surface,
  useTheme,
} from "react-native-paper";
import Animated, {
  FadeInDown,
  FadeInUp,
  SlideInRight,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  interpolate,
  Extrapolation,
  ZoomIn,
  BounceIn,
} from "react-native-reanimated";

const AnimatedCard = Animated.createAnimatedComponent(Card);
const AnimatedSurface = Animated.createAnimatedComponent(Surface);
const { width } = Dimensions.get("window");

export default function BadgesScreen() {
  const theme = useTheme();

  const shimmerValue = useSharedValue(0);

  useEffect(() => {
    shimmerValue.value = withRepeat(
      withSequence(
        withSpring(1, { duration: 2000 }),
        withSpring(0, { duration: 2000 })
      ),
      -1,
      true
    );
  }, []);

  const shimmerAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      shimmerValue.value,
      [0, 1],
      [0.3, 1],
      Extrapolation.CLAMP
    );

    return {
      opacity,
    };
  });

  const allBadges = [
    {
      id: 1,
      name: "Primeiro Passo",
      description: "Complete sua primeira atividade de bem-estar",
      icon: "🌱",
      earned: true,
      earnedDate: "15 Jan 2024",
      color: "#4CAF50",
    },
    {
      id: 2,
      name: "Explorador",
      description: "Experimente 3 tipos diferentes de atividades",
      icon: "🧭",
      earned: true,
      earnedDate: "18 Jan 2024",
      color: "#2196F3",
    },
    {
      id: 3,
      name: "Dedicado",
      description: "Complete atividades por 3 dias consecutivos",
      icon: "💪",
      earned: true,
      earnedDate: "20 Jan 2024",
      color: "#FF9800",
    },
    {
      id: 4,
      name: "Sequência de Fogo",
      description: "Mantenha uma sequência de 7 dias",
      icon: "🔥",
      earned: true,
      earnedDate: "22 Jan 2024",
      color: "#FF5722",
    },
    {
      id: 5,
      name: "Maratonista",
      description: "Mantenha uma sequência de 30 dias",
      icon: "🏃‍♂️",
      earned: true,
      earnedDate: "25 Fev 2024",
      color: "#E91E63",
    },
    {
      id: 6,
      name: "Lenda",
      description: "Mantenha uma sequência de 100 dias",
      icon: "👑",
      earned: false,
      progress: 35,
      total: 100,
      color: "#9C27B0",
    },
    {
      id: 7,
      name: "Mente Calma",
      description: "Complete 10 sessões de meditação",
      icon: "🧘‍♀️",
      earned: true,
      earnedDate: "28 Jan 2024",
      color: "#673AB7",
    },
    {
      id: 8,
      name: "Meditador",
      description: "Complete 50 sessões de meditação",
      icon: "🕉️",
      earned: true,
      earnedDate: "10 Fev 2024",
      color: "#3F51B5",
    },
    {
      id: 9,
      name: "Mestre Zen",
      description: "Complete 200 sessões de meditação",
      icon: "☯️",
      earned: false,
      progress: 127,
      total: 200,
      color: "#2196F3",
    },
    {
      id: 10,
      name: "Ativo",
      description: "Complete 25 atividades",
      icon: "⚡",
      earned: true,
      earnedDate: "05 Fev 2024",
      color: "#FFEB3B",
    },
    {
      id: 11,
      name: "Centurião",
      description: "Complete 100 atividades",
      icon: "💯",
      earned: true,
      earnedDate: "01 Mar 2024",
      color: "#FFC107",
    },
    {
      id: 12,
      name: "Incansável",
      description: "Complete 500 atividades",
      icon: "🚀",
      earned: false,
      progress: 127,
      total: 500,
      color: "#FF9800",
    },
    {
      id: 13,
      name: "Sociável",
      description: "Participe de 5 atividades em grupo",
      icon: "👥",
      earned: true,
      earnedDate: "25 Jan 2024",
      color: "#4CAF50",
    },
    {
      id: 14,
      name: "Líder Comunitário",
      description: "Participe de 25 atividades em grupo",
      icon: "🤝",
      earned: true,
      earnedDate: "10 Mar 2024",
      color: "#8BC34A",
    },
    {
      id: 15,
      name: "Inspirador",
      description: "Ajude 10 pessoas a completarem atividades",
      icon: "✨",
      earned: false,
      progress: 6,
      total: 10,
      color: "#CDDC39",
    },
    {
      id: 16,
      name: "Madrugador",
      description: "Complete 20 atividades antes das 7h",
      icon: "🌅",
      earned: true,
      earnedDate: "15 Mar 2024",
      color: "#FF7043",
    },
  ];

  const earnedBadges = allBadges.filter((badge) => badge.earned);
  const progressBadges = allBadges.filter((badge) => !badge.earned);

  const totalEarned = earnedBadges.length;
  const totalBadges = allBadges.length;
  const completionPercentage = Math.round((totalEarned / totalBadges) * 100);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Stats */}
        <Animated.View
          entering={FadeInUp.delay(200).springify()}
          style={styles.header}
        >
          <AnimatedSurface
            style={[
              styles.statsContainer,
              { backgroundColor: theme.colors.primaryContainer },
            ]}
            elevation={3}
          >
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text
                  style={[styles.statValue, { color: theme.colors.primary }]}
                >
                  {totalEarned}
                </Text>
                <Text
                  style={[
                    styles.statLabel,
                    { color: theme.colors.onPrimaryContainer },
                  ]}
                >
                  Conquistadas
                </Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text
                  style={[styles.statValue, { color: theme.colors.primary }]}
                >
                  {totalBadges}
                </Text>
                <Text
                  style={[
                    styles.statLabel,
                    { color: theme.colors.onPrimaryContainer },
                  ]}
                >
                  Total
                </Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text
                  style={[styles.statValue, { color: theme.colors.primary }]}
                >
                  {completionPercentage}%
                </Text>
                <Text
                  style={[
                    styles.statLabel,
                    { color: theme.colors.onPrimaryContainer },
                  ]}
                >
                  Completo
                </Text>
              </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
              <View
                style={[
                  styles.progressBarBg,
                  { backgroundColor: theme.colors.outline + "30" },
                ]}
              >
                <Animated.View
                  style={[
                    styles.progressBarFill,
                    {
                      backgroundColor: theme.colors.primary,
                      width: `${completionPercentage}%`,
                    },
                    shimmerAnimatedStyle,
                  ]}
                />
              </View>
            </View>
          </AnimatedSurface>
        </Animated.View>

        {/* Earned Badges */}
        {earnedBadges.length > 0 && (
          <Animated.View
            entering={FadeInDown.delay(300).springify()}
            style={styles.section}
          >
            <View style={styles.sectionHeader}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: theme.colors.onBackground },
                ]}
              >
                🏆 Conquistadas ({earnedBadges.length})
              </Text>
            </View>

            <View style={styles.badgesGrid}>
              {earnedBadges.map((badge, index) => (
                <Animated.View
                  key={badge.id}
                  entering={BounceIn.delay(index * 100).springify()}
                  style={styles.badgeItem}
                >
                  <TouchableOpacity activeOpacity={0.8}>
                    <AnimatedSurface
                      style={[
                        styles.earnedBadgeCard,
                        {
                          backgroundColor: badge.color + "15",
                          borderColor: badge.color + "40",
                        },
                      ]}
                      elevation={0}
                    >
                      <Text style={[styles.badgeIcon, { fontSize: 40 }]}>
                        {badge.icon}
                      </Text>

                      <Text style={[styles.badgeName, { color: badge.color }]}>
                        {badge.name}
                      </Text>

                      <Text
                        style={[
                          styles.badgeDescription,
                          { color: theme.colors.outline },
                        ]}
                      >
                        {badge.description}
                      </Text>

                      <View
                        style={[
                          styles.earnedBadge,
                          { backgroundColor: badge.color },
                        ]}
                      >
                        <Text style={styles.earnedText}>✓ Conquistada</Text>
                      </View>

                      <Text
                        style={[
                          styles.badgeDate,
                          { color: theme.colors.outline },
                        ]}
                      >
                        {badge.earnedDate}
                      </Text>
                    </AnimatedSurface>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </Animated.View>
        )}

        {/* Progress Badges */}
        {progressBadges.length > 0 && (
          <Animated.View
            entering={FadeInDown.delay(400).springify()}
            style={styles.section}
          >
            <View style={styles.sectionHeader}>
              <Text
                style={[
                  styles.sectionTitle,
                  { color: theme.colors.onBackground },
                ]}
              >
                🎯 Em Progresso ({progressBadges.length})
              </Text>
            </View>

            <View style={styles.progressBadgesContainer}>
              {progressBadges.map((badge, index) => (
                <Animated.View
                  key={badge.id}
                  entering={ZoomIn.delay(index * 150).springify()}
                >
                  <TouchableOpacity activeOpacity={0.8}>
                    <AnimatedCard
                      style={[
                        styles.progressBadgeCard,
                        {
                          backgroundColor: theme.colors.surfaceVariant,
                          borderLeftColor: badge.color,
                          borderLeftWidth: 4,
                        },
                      ]}
                      mode="outlined"
                    >
                      <Card.Content style={styles.progressBadgeContent}>
                        <View style={styles.progressBadgeRow}>
                          <View
                            style={[
                              styles.progressBadgeIcon,
                              { backgroundColor: badge.color + "20" },
                            ]}
                          >
                            <Text
                              style={[
                                styles.progressBadgeEmoji,
                                { opacity: 0.7 },
                              ]}
                            >
                              {badge.icon}
                            </Text>
                          </View>

                          <View style={styles.progressBadgeInfo}>
                            <Text
                              style={[
                                styles.progressBadgeName,
                                { color: theme.colors.onSurfaceVariant },
                              ]}
                            >
                              {badge.name}
                            </Text>

                            <Text
                              style={[
                                styles.progressBadgeDescription,
                                { color: theme.colors.outline },
                              ]}
                            >
                              {badge.description}
                            </Text>

                            {badge.progress && badge.total && (
                              <View style={styles.progressSection}>
                                <View style={styles.progressBarContainer}>
                                  <View
                                    style={[
                                      styles.progressBarBg,
                                      {
                                        backgroundColor:
                                          theme.colors.outline + "20",
                                      },
                                    ]}
                                  >
                                    <View
                                      style={[
                                        styles.progressBarFill,
                                        {
                                          backgroundColor: badge.color,
                                          width: `${
                                            (badge.progress / badge.total) * 100
                                          }%`,
                                        },
                                      ]}
                                    />
                                  </View>
                                  <Text
                                    style={[
                                      styles.progressText,
                                      { color: badge.color },
                                    ]}
                                  >
                                    {badge.progress}/{badge.total}
                                  </Text>
                                </View>
                                <Text
                                  style={[
                                    styles.progressPercentage,
                                    { color: theme.colors.outline },
                                  ]}
                                >
                                  {Math.round(
                                    (badge.progress / badge.total) * 100
                                  )}
                                  % completo
                                </Text>
                              </View>
                            )}
                          </View>
                        </View>
                      </Card.Content>
                    </AnimatedCard>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </Animated.View>
        )}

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
  header: {
    marginBottom: 24,
  },
  statsContainer: {
    borderRadius: 16,
    padding: 20,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    textAlign: "center",
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "rgba(0,0,0,0.1)",
    marginHorizontal: 16,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBarBg: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  badgesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  badgeItem: {
    width: (width - 56) / 2,
  },
  earnedBadgeCard: {
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    minHeight: 200,
    justifyContent: "center",
    borderWidth: 2,
    position: "relative",
  },
  badgeIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  badgeName: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  badgeDescription: {
    fontSize: 12,
    textAlign: "center",
    marginBottom: 12,
    lineHeight: 16,
  },
  earnedBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginBottom: 8,
  },
  earnedText: {
    color: "white",
    fontSize: 11,
    fontWeight: "bold",
  },
  badgeDate: {
    fontSize: 10,
    textAlign: "center",
  },
  progressBadgesContainer: {
    gap: 16,
  },
  progressBadgeCard: {
    borderRadius: 12,
  },
  progressBadgeContent: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  progressBadgeRow: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  progressBadgeIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  progressBadgeEmoji: {
    fontSize: 28,
  },
  progressBadgeInfo: {
    flex: 1,
  },
  progressBadgeName: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
  },
  progressBadgeDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 18,
  },
  progressSection: {
    gap: 8,
  },
  progressBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "600",
    minWidth: 50,
  },
  progressPercentage: {
    fontSize: 11,
    fontStyle: "italic",
  },
  bottomSpacing: {
    height: 20,
  },
});
