import { router } from "expo-router";
import React, { useEffect } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { Text, Card, Surface, useTheme, FAB, Button } from "react-native-paper";
import Animated, {
  FadeInUp,
  FadeInDown,
  withSpring,
  withRepeat,
  interpolate,
  withSequence,
  SlideInRight,
  Extrapolation,
  useSharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import Groups from "@/assets/images/groups.svg";

const AnimatedCard = Animated.createAnimatedComponent(Card);
const AnimatedSurface = Animated.createAnimatedComponent(Surface);

export default function GroupsScreen() {
  const theme = useTheme();

  const groupPulse = useSharedValue(0);

  useEffect(() => {
    groupPulse.value = withRepeat(
      withSequence(
        withSpring(1, { duration: 2500 }),
        withSpring(0, { duration: 2500 })
      ),
      -1,
      true
    );
  }, []);

  const groupAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      groupPulse.value,
      [0, 1],
      [1, 1.05],
      Extrapolation.CLAMP
    );

    return {
      transform: [{ scale }],
    };
  });

  const groups = [
    {
      id: 1,
      name: "Família",
      members: 4,
      activeMembers: 3,
      lastActivity: "2 min atrás",
      color: theme.colors.primary,
    },
    {
      id: 2,
      name: "Amigos da Faculdade",
      members: 8,
      activeMembers: 5,
      lastActivity: "15 min atrás",
      color: theme.colors.secondary,
    },
    {
      id: 3,
      name: "Colegas de Trabalho",
      members: 12,
      activeMembers: 7,
      lastActivity: "1 hora atrás",
      color: theme.colors.tertiary,
    },
  ];

  const collaborativeActivities = [
    {
      id: 1,
      title: "Meditação em Grupo",
      group: "Família Silva",
      participants: ["Você", "Ana", "João", "Maria"],
      completed: 4,
      total: 4,
      time: "14:30",
    },
    {
      id: 2,
      title: "Caminhada Matinal",
      group: "Amigos da Faculdade",
      participants: ["Pedro", "Lucas", "Sofia", "Carla"],
      completed: 4,
      total: 8,
      time: "07:00",
    },
    {
      id: 3,
      title: "Momento de leitura",
      group: "Colegas de Trabalho",
      participants: ["Roberto", "Fernanda"],
      completed: 2,
      total: 12,
      time: "16:00",
    },
  ];

  const handleOpenChat = () => {
    router.push("/group-chat/group-chat");
  };

  const handleAddActivity = () => {
    router.push("/(tabs)/activity");
  };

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
              styles.groupsOverviewContainer,
              {
                backgroundColor: theme.dark
                  ? theme.colors.tertiary
                  : theme.colors.primary,
              },
            ]}
            elevation={2}
          >
            <Animated.View style={groupAnimatedStyle}>
              <Text
                style={[styles.groupsIcon, { color: theme.colors.primary }]}
              >
                <Groups width={42} height={42} />
              </Text>
            </Animated.View>
            <Text
              style={[
                styles.groupsLabel,
                {
                  color: theme.dark
                    ? "#ffffff"
                    : theme.colors.onPrimaryContainer,
                },
              ]}
            >
              {groups.length} Grupos
            </Text>
          </AnimatedSurface>

          <AnimatedSurface
            style={[
              styles.activeContainer,
              { backgroundColor: theme.colors.secondaryContainer },
            ]}
            elevation={3}
          >
            <Text
              style={[
                styles.activeLabel,
                { color: theme.colors.onSecondaryContainer },
              ]}
            >
              Ativos Agora
            </Text>
            <Text
              style={[styles.activeValue, { color: theme.colors.secondary }]}
            >
              {groups.reduce((sum, group) => sum + group.activeMembers, 0)}
            </Text>
          </AnimatedSurface>
        </Animated.View>

        {/* Groups List */}
        <Animated.View
          entering={FadeInDown.delay(400).springify()}
          style={styles.sectionContainer}
        >
          <Text
            style={[styles.sectionTitle, { color: theme.colors.onBackground }]}
          >
            Seus Grupos
          </Text>

          <View style={styles.groupsContainer}>
            {groups.map((group, index) => (
              <Animated.View
                key={group.id}
                entering={SlideInRight.delay(index * 100).springify()}
              >
                <AnimatedCard
                  style={[
                    styles.groupCard,
                    { backgroundColor: theme.colors.surfaceVariant },
                  ]}
                  mode="outlined"
                >
                  <Card.Content style={styles.groupContent}>
                    <View style={styles.groupRow}>
                      <View style={styles.groupInfo}>
                        <View
                          style={[
                            styles.groupColorIndicator,
                            { backgroundColor: group.color },
                          ]}
                        />
                        <View>
                          <Text
                            style={[
                              styles.groupName,
                              { color: theme.colors.onSurfaceVariant },
                            ]}
                          >
                            {group.name}
                          </Text>
                          <Text
                            style={[
                              styles.groupMembers,
                              { color: theme.colors.outline },
                            ]}
                          >
                            {group.activeMembers}/{group.members} ativos •{" "}
                            {group.lastActivity}
                          </Text>
                        </View>
                      </View>
                      <Button
                        mode="contained-tonal"
                        compact
                        style={{ width: 40 }}
                        onPress={() => handleOpenChat()}
                      >
                        {""}
                      </Button>
                    </View>
                  </Card.Content>
                </AnimatedCard>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(600).springify()}
          style={styles.sectionContainer}
        >
          <Text
            style={[styles.sectionTitle, { color: theme.colors.onBackground }]}
          >
            Atividades Colaborativas
          </Text>

          <View style={styles.activitiesContainer}>
            {collaborativeActivities.map((activity, index) => (
              <Animated.View
                key={activity.id}
                entering={SlideInRight.delay(index * 150).springify()}
              >
                <AnimatedCard
                  style={[
                    styles.activityCard,
                    {
                      backgroundColor:
                        activity.completed === activity.total
                          ? theme.colors.primaryContainer
                          : theme.colors.surfaceVariant,
                      borderColor:
                        activity.completed === activity.total
                          ? theme.colors.primary
                          : theme.colors.outline,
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
                              color:
                                activity.completed === activity.total
                                  ? theme.colors.onPrimaryContainer
                                  : theme.colors.onSurfaceVariant,
                            },
                          ]}
                        >
                          {activity.title}
                        </Text>
                        <Text
                          style={[
                            styles.activityGroup,
                            { color: theme.colors.outline },
                          ]}
                        >
                          {activity.group}
                        </Text>
                        <Text
                          style={[
                            styles.activityParticipants,
                            { color: theme.colors.outline },
                          ]}
                        >
                          {activity.participants.join(", ")}
                        </Text>
                      </View>
                      <View style={styles.activityCardInfo}>
                        <Text
                          style={[
                            styles.activityTime,
                            { color: theme.colors.outline },
                          ]}
                        >
                          {activity.time}
                        </Text>
                        <View style={styles.progressContainer}>
                          <Text
                            style={[
                              styles.progressText,
                              { color: theme.colors.onSurfaceVariant },
                            ]}
                          >
                            {activity.completed}/{activity.total}
                          </Text>
                          {activity.completed === activity.total ? (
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
                            <View style={styles.progressBar}>
                              <View
                                style={[
                                  styles.progressFill,
                                  {
                                    backgroundColor: theme.colors.primary,
                                    width: `${
                                      (activity.completed / activity.total) *
                                      100
                                    }%`,
                                  },
                                ]}
                              />
                            </View>
                          )}
                        </View>
                      </View>
                    </View>
                  </Card.Content>
                </AnimatedCard>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        onPress={handleAddActivity}
        label="Nova Atividade"
      />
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
    paddingBottom: 100,
  },
  header: {
    marginBottom: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  groupsOverviewContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    minWidth: 120,
  },
  groupsIcon: {
    fontSize: 28,
  },
  groupsLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  activeContainer: {
    minWidth: 120,
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: "center",
    paddingHorizontal: 24,
  },
  activeLabel: {
    fontSize: 14,
    marginBottom: 4,
    fontWeight: "600",
  },
  activeValue: {
    fontSize: 24,
    fontWeight: "bold",
  },
  sectionContainer: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  groupsContainer: {
    gap: 12,
  },
  groupCard: {
    borderRadius: 8,
  },
  groupContent: {
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  groupRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  groupInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  groupColorIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  groupName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  groupMembers: {
    fontSize: 12,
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
    flex: 1,
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  activityGroup: {
    fontSize: 14,
    marginBottom: 2,
  },
  activityParticipants: {
    fontSize: 12,
  },
  activityCardInfo: {
    alignItems: "flex-end",
    marginLeft: 16,
  },
  activityTime: {
    fontSize: 12,
    marginBottom: 8,
  },
  progressContainer: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
  },
  progressBar: {
    width: 40,
    height: 6,
    backgroundColor: "rgba(0,0,0,0.1)",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  completedIcon: {
    fontSize: 20,
    fontWeight: "bold",
  },
  bottomSpacing: {
    height: 20,
  },
  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
  },
});
