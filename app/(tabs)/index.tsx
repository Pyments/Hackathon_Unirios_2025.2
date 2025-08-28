import { getUserHabits } from "@/services/habitsService";
import { Habit } from "@/types/Habit";
import { useFocusEffect } from "@react-navigation/native";
import { getAuth } from "firebase/auth";
import React, { useCallback, useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Card, Surface, Text, useTheme } from "react-native-paper";
import Animated, {
  Extrapolation,
  FadeInDown,
  FadeInUp,
  interpolate,
  SlideInRight,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
} from "react-native-reanimated";
import Fire from "../../assets/images/fire";

const AnimatedCard = Animated.createAnimatedComponent(Card);
const AnimatedSurface = Animated.createAnimatedComponent(Surface);

export default function HomeScreen() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  const streakPulse = useSharedValue(0);

  useEffect(() => {
    streakPulse.value = withRepeat(
      withSequence(
        withSpring(1, { duration: 2000 }),
        withSpring(0, { duration: 2000 })
      ),
      -1,
      true
    );
  }, []);

  const streakAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      streakPulse.value,
      [0, 1],
      [1, 1.15],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ scale }],
    };
  });

  useFocusEffect(
    useCallback(() => {
      const fetchHabits = async () => {
        try {
          const auth = getAuth();
          const userId = auth.currentUser?.uid;
          if (!userId) return;

          const userHabits = await getUserHabits(userId);
          setHabits(userHabits);
        } catch (err) {
          console.error("Erro ao carregar hábitos:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchHabits();
    }, [])
  );

  // const activities = [
  //   { id: 1, title: "Atividade 01", completed: true },
  //   { id: 2, title: "Atividade 02", completed: false },
  //   { id: 3, title: "Atividade 03", completed: false },
  //   { id: 4, title: "Atividade 04", completed: false },
  //   { id: 5, title: "Atividade 05", completed: false },
  // ];

  console.log(habits);
  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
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
            <Fire width={42} height={42} />
          </Animated.View>
        </AnimatedSurface>

        <View>
          <AnimatedSurface
            style={[
              styles.scoreContainer,
              { backgroundColor: theme.colors.primaryContainer },
            ]}
            elevation={3}
          >
            <Text
              style={[
                styles.scoreLabel,
                { color: theme.colors.onSecondaryContainer },
              ]}
            >
              Pontos
            </Text>
            <Text
              style={[styles.scoreValue, { color: theme.colors.secondary }]}
            >
              1,250
            </Text>
          </AnimatedSurface>
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(400).springify()}
        style={styles.streakMessageContainer}
      >
        <Text
          style={[styles.streakMessage, { color: theme.colors.onBackground }]}
        >
          Você está com uma sequência de
        </Text>
        <Text style={[styles.streakDays, { color: theme.colors.primary }]}>
          35 dias!
        </Text>
      </Animated.View>
      <View style={styles.activitiesContainer}>
        {habits.map((habit, index) => (
          <Animated.View
            key={habit.habitId}
            entering={SlideInRight.delay(index * 100).springify()}
          >
            <AnimatedCard
              style={[
                styles.activityCard,
                {
                  // backgroundColor: activity.completed
                  //   ? theme.colors.primaryContainer
                  //   : theme.colors.surfaceVariant,
                  // borderColor: activity.completed
                  //   ? theme.colors.primary
                  //   : theme.colors.outline,
                  backgroundColor: theme.colors.surfaceVariant,
                  borderColor: theme.colors.outline,
                },
              ]}
              onPress={() => {}}
              mode="outlined"
            >
              <Card.Content style={styles.activityContent}>
                <View style={styles.activityRow}>
                  <View style={styles.activityTitleContainer}>
                    <Text
                      style={[
                        styles.activityTitle,
                        {
                          // color: activity.completed
                          //   ? theme.colors.onPrimaryContainer
                          //   : theme.colors.onSurfaceVariant,
                          color: theme.colors.onSurfaceVariant,
                        },
                      ]}
                    >
                      {habit.title}
                    </Text>
                    <Text>Usuário / detalhe</Text>
                  </View>
                  <View style={styles.activityCardInfo}>
                    <Text>13:22</Text>
                    {/* {habit.completed ? (
                      <Animated.Text
                        entering={FadeInDown.delay(200 + index * 100)}
                        style={[
                          styles.completedIcon,
                          { color: theme.colors.primary },
                        ]}
                      >
                        ✓
                      </Animated.Text>
                    ) : (
                      <View style={{ width: 20 }}></View>
                    )} */}
                  </View>
                </View>
              </Card.Content>
            </AnimatedCard>
          </Animated.View>
        ))}
      </View>
      <View style={styles.bottomSpacing} />
    </ScrollView>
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
  },
  header: {
    marginBottom: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  streakContainer: {
    width: 80,
    height: 80,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  streakIcon: {
    fontSize: 32,
  },
  scoreContainer: {
    height: 80,
    minWidth: 120,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    paddingHorizontal: 24,
  },
  scoreLabel: {
    fontSize: 14,
    marginBottom: 2,
    fontWeight: "600",
  },
  scoreValue: {
    fontSize: 20,
    fontWeight: "bold",
  },
  streakMessageContainer: {
    marginBottom: 40,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  streakMessage: {
    fontSize: 18,
    marginBottom: 8,
    textAlign: "center",
  },
  streakDays: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
  },
  activitiesContainer: {
    gap: 12,
  },
  activityCard: {
    borderWidth: 2,
    borderRadius: 8,
  },
  activityContent: {
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  activityTitleContainer: {
    display: "flex",
    flexDirection: "column",
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  activityCardInfo: {
    display: "flex",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  completedIcon: {
    fontSize: 24,
    fontWeight: "bold",
  },
  bottomSpacing: {
    height: 100,
  },
  themeDemoContainer: {
    marginBottom: 30,
    alignItems: "center",
    paddingHorizontal: 20,
  },
  themeDemoTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 16,
  },
});
