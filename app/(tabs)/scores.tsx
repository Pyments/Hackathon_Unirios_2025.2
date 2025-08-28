import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Text, Card, Surface, useTheme, Button } from "react-native-paper";
import { router } from "expo-router";
import { Calendar } from "react-native-calendars";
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
} from "react-native-reanimated";

const AnimatedCard = Animated.createAnimatedComponent(Card);
const AnimatedSurface = Animated.createAnimatedComponent(Surface);

export default function ScoresScreen() {
  const theme = useTheme();
  const today = new Date();

  const streakPulse = useSharedValue(0);

  useEffect(() => {
    streakPulse.value = withRepeat(
      withSequence(
        withSpring(1, { duration: 3000 }),
        withSpring(0, { duration: 3000 })
      ),
      -1,
      true
    );
  }, []);

  const streakAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      streakPulse.value,
      [0, 1],
      [1, 1.1],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ scale }],
    };
  });

  const generateCalendarData = () => {
    const data: { [key: string]: { marked: boolean; dotColor: string } } = {};
    const activityData: {
      [key: string]: Array<{
        type: string;
        name: string;
        duration: number;
        completed: boolean;
        color: string;
        icon: string;
      }>;
    } = {};

    const activityTypes = [
      {
        type: "meditation",
        name: "Meditação",
        icon: "🧘‍♀️",
        color: "#673AB7",
        durations: [10, 15, 20, 30],
      },
      {
        type: "exercise",
        name: "Exercício",
        icon: "💪",
        color: "#FF5722",
        durations: [20, 30, 45, 60],
      },
      {
        type: "reading",
        name: "Leitura",
        icon: "📚",
        color: "#2196F3",
        durations: [15, 30, 45, 60],
      },
      {
        type: "journaling",
        name: "Diário",
        icon: "✍️",
        color: "#4CAF50",
        durations: [10, 15, 20],
      },
      {
        type: "breathing",
        name: "Respiração",
        icon: "🌬️",
        color: "#00BCD4",
        durations: [5, 10, 15],
      },
      {
        type: "gratitude",
        name: "Gratidão",
        icon: "🙏",
        color: "#FF9800",
        durations: [5, 10, 15],
      },
      {
        type: "walk",
        name: "Caminhada",
        icon: "🚶‍♀️",
        color: "#8BC34A",
        durations: [15, 30, 45, 60],
      },
      {
        type: "sleep",
        name: "Sono Qualidade",
        icon: "😴",
        color: "#9C27B0",
        durations: [480, 510, 540],
      },
    ];

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];

      const daysSinceToday = i;
      const activityChance = Math.max(0.2, 1 - daysSinceToday * 0.02);
      const hasActivity = Math.random() < activityChance;

      if (hasActivity) {
        const activities = [];
        const numActivities = Math.floor(Math.random() * 3) + 1;

        for (let j = 0; j < numActivities; j++) {
          const activityType =
            activityTypes[Math.floor(Math.random() * activityTypes.length)];
          const duration =
            activityType.durations[
              Math.floor(Math.random() * activityType.durations.length)
            ];
          const completed = Math.random() > 0.15; 

          activities.push({
            type: activityType.type,
            name: activityType.name,
            duration,
            completed,
            color: activityType.color,
            icon: activityType.icon,
          });
        }

        activityData[dateStr] = activities;

        const completedActivities = activities.filter((a) => a.completed);
        const completionRate = completedActivities.length / activities.length;

        let dotColor = "#E0E0E0";
        if (completionRate >= 0.8) {
          dotColor = "#4CAF50"; 
        } else if (completionRate >= 0.5) {
          dotColor = "#FF9800"; 
        } else if (completionRate > 0) {
          dotColor = "#F44336"; 
        }

        data[dateStr] = {
          marked: true,
          dotColor,
        };
      }
    }

    return { calendarData: data, activityData };
  };

  const { calendarData, activityData } = generateCalendarData();

  const getActivityTypeStats = () => {
    const stats: {
      [key: string]: {
        count: number;
        totalDuration: number;
        color: string;
        icon: string;
      };
    } = {};

    Object.values(activityData).forEach((dayActivities) => {
      dayActivities.forEach((activity) => {
        if (activity.completed) {
          if (!stats[activity.type]) {
            stats[activity.type] = {
              count: 0,
              totalDuration: 0,
              color: activity.color,
              icon: activity.icon,
            };
          }
          stats[activity.type].count++;
          stats[activity.type].totalDuration += activity.duration;
        }
      });
    });

    return Object.entries(stats)
      .map(([type, data]) => ({
        type,
        ...data,
      }))
      .sort((a, b) => b.count - a.count);
  };

  const activityStats = getActivityTypeStats();

  const formatDuration = (minutes: number) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
    }
    return `${minutes}min`;
  };

  const badges = [
    {
      id: 1,
      name: "Iniciante",
      description: "Complete sua primeira atividade",
      icon: "🌱",
      earned: true,
      earnedDate: "15 Jan 2024",
    },
    {
      id: 2,
      name: "Sequência",
      description: "Mantenha uma sequência de 7 dias",
      icon: "🔥",
      earned: true,
      earnedDate: "22 Jan 2024",
    },
    {
      id: 3,
      name: "Meditador",
      description: "Complete 50 sessões de meditação",
      icon: "🧘‍♀️",
      earned: true,
      earnedDate: "10 Fev 2024",
    },
    {
      id: 4,
      name: "Maratonista",
      description: "Mantenha uma sequência de 30 dias",
      icon: "🏃‍♂️",
      earned: true,
      earnedDate: "15 Fev 2024",
    },
    {
      id: 5,
      name: "Centena!",
      description: "Complete 100 atividades",
      icon: "💯",
      earned: true,
      earnedDate: "01 Mar 2024",
    },
    {
      id: 6,
      name: "Social",
      description: "Participe de 25 atividades em grupo",
      icon: "👥",
      earned: true,
      earnDate: "10 Mar 2024",
    },
    {
      id: 7,
      name: "Lenda",
      description: "Mantenha uma sequência de 100 dias",
      icon: "👑",
      earned: false,
      progress: 35,
      total: 100,
    },
    {
      id: 8,
      name: "Mestre Zen",
      description: "Complete 200 sessões de meditação",
      icon: "☯️",
      earned: false,
      progress: 127,
      total: 200,
    },
  ];

  const earnedBadges = badges.filter((badge) => badge.earned);
  const unlockedBadges = badges.filter((badge) => !badge.earned);

  const currentStreak = 35;
  const totalActivities = 127;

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
          style={styles.header}
        >
          <AnimatedSurface
            style={[
              styles.streakContainer,
              { backgroundColor: theme.colors.primaryContainer },
            ]}
            elevation={2}
          >
            <Animated.View style={streakAnimatedStyle}>
              <Text
                style={[styles.streakIcon, { color: theme.colors.primary }]}
              >
                🔥
              </Text>
            </Animated.View>
            <Text
              style={[
                styles.streakValue,
                { color: theme.colors.onPrimaryContainer },
              ]}
            >
              {currentStreak}
            </Text>
            <Text style={[styles.streakLabel, { color: theme.colors.outline }]}>
              dias seguidos
            </Text>
          </AnimatedSurface>

          <AnimatedSurface
            style={[
              styles.totalContainer,
              { backgroundColor: theme.colors.secondaryContainer },
            ]}
            elevation={3}
          >
            <Text style={[styles.totalIcon, { color: theme.colors.secondary }]}>
              ⭐
            </Text>
            <Text
              style={[
                styles.totalValue,
                { color: theme.colors.onSecondaryContainer },
              ]}
            >
              {totalActivities}
            </Text>
            <Text style={[styles.totalLabel, { color: theme.colors.outline }]}>
              atividades
            </Text>
          </AnimatedSurface>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(400).springify()}
          style={styles.calendarSection}
        >
          <View style={styles.calendarHeader}>
            <Text
              style={[
                styles.sectionTitle,
                { color: theme.colors.onBackground },
              ]}
            >
              Frequência de Atividades
            </Text>
          </View>

          <AnimatedSurface
            style={[
              styles.calendarContainer,
              { backgroundColor: theme.colors.surface },
            ]}
            elevation={2}
          >
            <Calendar
              current={new Date().toISOString().split("T")[0]}
              markedDates={calendarData}
              theme={{
                backgroundColor: theme.colors.surface,
                calendarBackground: theme.colors.surface,
                textSectionTitleColor: theme.colors.onSurface,
                selectedDayBackgroundColor: theme.colors.primary,
                selectedDayTextColor: theme.colors.onPrimary,
                todayTextColor: theme.colors.primary,
                dayTextColor: theme.colors.onSurface,
                textDisabledColor: theme.colors.outline,
                dotColor: theme.colors.primary,
                selectedDotColor: theme.colors.onPrimary,
                arrowColor: theme.colors.primary,
                monthTextColor: theme.colors.onSurface,
                indicatorColor: theme.colors.primary,
                textDayFontWeight: "500",
                textMonthFontWeight: "bold",
                textDayHeaderFontWeight: "600",
              }}
              style={styles.calendar}
              hideExtraDays={true}
              disableMonthChange={false}
              firstDay={0}
              hideDayNames={false}
              showWeekNumbers={false}
              disableArrowLeft={false}
              disableArrowRight={false}
              disableAllTouchEventsForDisabledDays={true}
              renderArrow={(direction) => (
                <Text style={{ color: theme.colors.primary, fontSize: 18 }}>
                  {direction === "left" ? "‹" : "›"}
                </Text>
              )}
            />

            <View style={styles.legend}>
              <Text
                style={[styles.legendText, { color: theme.colors.outline }]}
              >
                Menos atividade
              </Text>
              <View style={styles.legendDots}>
                <View
                  style={[styles.legendDot, { backgroundColor: "#F44336" }]}
                />
                <View
                  style={[styles.legendDot, { backgroundColor: "#2196F3" }]}
                />
                <View
                  style={[styles.legendDot, { backgroundColor: "#FF9800" }]}
                />
                <View
                  style={[styles.legendDot, { backgroundColor: "#4CAF50" }]}
                />
              </View>
              <Text
                style={[styles.legendText, { color: theme.colors.outline }]}
              >
                Mais atividade
              </Text>
            </View>
          </AnimatedSurface>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(600).springify()}
          style={styles.badgesSection}
        >
          <View style={styles.sectionHeader}>
            <Text
              style={[
                styles.sectionTitle,
                { color: theme.colors.onBackground },
              ]}
            >
              Conquistas Desbloqueadas ({earnedBadges.length})
            </Text>
            <Button
              mode="outlined"
              onPress={() => router.push("/scores/badges")}
              style={styles.viewAllButton}
              labelStyle={styles.viewAllButtonText}
              icon="trophy"
            >
              {""}
            </Button>
          </View>

          <View style={styles.badgesGrid}>
            {earnedBadges.map((badge, index) => (
              <Animated.View
                key={badge.id}
                entering={SlideInRight.delay(index * 100).springify()}
                style={styles.badgeItem}
              >
                <AnimatedSurface
                  style={[
                    styles.badgeCard,
                    { backgroundColor: theme.colors.primaryContainer },
                  ]}
                  elevation={2}
                >
                  <Text
                    style={[styles.badgeIcon, { color: theme.colors.primary }]}
                  >
                    {badge.icon}
                  </Text>
                  <Text
                    style={[
                      styles.badgeName,
                      { color: theme.colors.onPrimaryContainer },
                    ]}
                  >
                    {badge.name}
                  </Text>
                  <Text
                    style={[
                      styles.badgeDescription,
                      { color: theme.colors.inverseSurface },
                    ]}
                  >
                    {badge.description}
                  </Text>
                  <Text
                    style={[styles.badgeDate, { color: theme.colors.outline }]}
                  >
                    {badge.earnedDate}
                  </Text>
                </AnimatedSurface>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(800).springify()}
          style={styles.progressSection}
        >
          <Text
            style={[styles.sectionTitle, { color: theme.colors.onBackground }]}
          >
            Próximas Conquistas
          </Text>

          <View style={styles.progressBadgesContainer}>
            {unlockedBadges.map((badge, index) => (
              <Animated.View
                key={badge.id}
                entering={SlideInRight.delay(index * 150).springify()}
              >
                <AnimatedCard
                  style={[
                    styles.progressBadgeCard,
                    { backgroundColor: theme.colors.surfaceVariant },
                  ]}
                  mode="outlined"
                >
                  <Card.Content style={styles.progressBadgeContent}>
                    <View style={styles.progressBadgeRow}>
                      <View style={styles.progressBadgeIcon}>
                        <Text
                          style={[styles.progressBadgeEmoji, { opacity: 0.5 }]}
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
                          <View style={styles.progressBarContainer}>
                            <View
                              style={[
                                styles.progressBarBg,
                                {
                                  backgroundColor: theme.colors.outline + "30",
                                },
                              ]}
                            >
                              <View
                                style={[
                                  styles.progressBarFill,
                                  {
                                    backgroundColor: theme.colors.primary,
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
                                { color: theme.colors.outline },
                              ]}
                            >
                              {badge.progress}/{badge.total}
                            </Text>
                          </View>
                        )}
                      </View>
                    </View>
                  </Card.Content>
                </AnimatedCard>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {activityStats.length > 0 && (
          <Animated.View
            entering={FadeInDown.delay(1000).springify()}
            style={styles.statsSection}
          >
            <Text
              style={[
                styles.sectionTitle,
                { color: theme.colors.onBackground },
              ]}
            >
              📊 Estatísticas de Atividades
            </Text>

            <View style={styles.statsGrid}>
              {activityStats.slice(0, 6).map((stat, index) => (
                <Animated.View
                  key={stat.type}
                  entering={SlideInRight.delay(index * 100).springify()}
                  style={styles.statCard}
                >
                  <AnimatedSurface
                    style={[
                      styles.statCardSurface,
                      {
                        backgroundColor: stat.color + "15",
                        borderColor: stat.color,
                      },
                    ]}
                    elevation={0}
                  >
                    <Text style={styles.statCardIcon}>{stat.icon}</Text>
                    <Text style={[styles.statCardCount, { color: stat.color }]}>
                      {stat.count}
                    </Text>
                    <Text
                      style={[
                        styles.statCardDuration,
                        { color: theme.colors.outline },
                      ]}
                    >
                      {formatDuration(stat.totalDuration)}
                    </Text>
                  </AnimatedSurface>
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
    marginBottom: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  streakContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 16,
    alignItems: "center",
    minWidth: 140,
  },
  streakIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  streakValue: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 4,
  },
  streakLabel: {
    fontSize: 12,
    textAlign: "center",
  },
  totalContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 16,
    alignItems: "center",
    minWidth: 140,
  },
  totalIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  totalValue: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 4,
  },
  totalLabel: {
    fontSize: 12,
    textAlign: "center",
  },
  calendarSection: {
    marginBottom: 30,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  monthLabel: {
    fontSize: 14,
    textTransform: "capitalize",
  },
  calendarContainer: {
    borderRadius: 12,
    padding: 16,
    overflow: "hidden",
  },
  calendar: {
    borderRadius: 12,
  },
  legend: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    gap: 8,
  },
  legendText: {
    fontSize: 12,
    marginHorizontal: 4,
  },
  legendDots: {
    flexDirection: "row",
    gap: 6,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  badgesSection: {
    marginBottom: 30,
  },
  sectionHeader: {
    marginBottom: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  calendarButton: {
    borderRadius: 20,
  },
  calendarButtonText: {
    fontSize: 12,
  },
  viewAllButton: {
    borderRadius: 20,
  },
  viewAllButtonText: {
    fontSize: 12,
  },
  badgesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  badgeItem: {
    width: "48%",
  },
  badgeCard: {
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    minHeight: 170,
    justifyContent: "center",
  },
  badgeIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  badgeName: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
  badgeDescription: {
    fontSize: 11,
    textAlign: "center",
    marginBottom: 8,
    lineHeight: 14,
  },
  badgeDate: {
    fontSize: 10,
    textAlign: "center",
  },
  progressSection: {
    marginBottom: 30,
  },
  progressBadgesContainer: {
    gap: 12,
  },
  progressBadgeCard: {
    borderRadius: 8,
  },
  progressBadgeContent: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  progressBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  progressBadgeIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(0,0,0,0.05)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  progressBadgeEmoji: {
    fontSize: 24,
  },
  progressBadgeInfo: {
    flex: 1,
  },
  progressBadgeName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  progressBadgeDescription: {
    fontSize: 14,
    marginBottom: 8,
  },
  progressBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  progressBarBg: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: "600",
    minWidth: 40,
  },
  bottomSpacing: {
    height: 20,
  },
  statsSection: {
    marginBottom: 30,
  },
  statsGrid: {
    justifyContent: "space-around",
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  statCard: {
    minWidth: 100,
    width: "auto",
  },
  statCardSurface: {
    marginTop: 10,
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    minHeight: 100,
    borderWidth: 2,
    justifyContent: "center",
  },
  statCardIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statCardCount: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statCardDuration: {
    fontSize: 12,
    textAlign: "center",
  },
});
