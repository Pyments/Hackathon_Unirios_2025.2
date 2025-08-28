import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { Text, Card, Surface, useTheme, Modal, TextInput } from "react-native-paper";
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
import { getUserHabits, markHabitCompleted } from "@/services/habitsService";
import Fire from "../../assets/images/fire";
import { Habit } from "@/types/Habit";
import { getAuth } from "firebase/auth";

const AnimatedCard = Animated.createAnimatedComponent(Card);
const AnimatedSurface = Animated.createAnimatedComponent(Surface);

export default function HomeScreen() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [modalData, setModalData] = useState({
    habitId: "",
    title: "",
    description: "",
    timesPerDay: 0,
    commentary: "",
    markAsComplete : false
  });
  const auth = getAuth();
  const theme = useTheme();

  const streakPulse = useSharedValue(0);

  const showModal = () => setModalVisible(true);
  const hideModal = () => setModalVisible(false);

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

  useEffect(() => {
    const fetchHabits = async () => {
      try {
        // const auth = getAuth();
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
  }, []);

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
                  backgroundColor:theme.colors.surfaceVariant,
                  borderColor:theme.colors.outline,
                },
              ]}
              onPress={() => {}}
              mode="outlined"
            >
              <TouchableOpacity onPress={() => {
                showModal();
                setModalData({...modalData, habitId: habit.habitId, title: habit.title, description: habit.description!, timesPerDay: habit.timesPerDay })
              }}>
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
                            color: theme.colors.onSurfaceVariant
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
              </TouchableOpacity>
            </AnimatedCard>
          </Animated.View>
        ))}
      </View>
      <View style={styles.bottomSpacing} />
      <Modal visible={modalVisible} onDismiss={hideModal} contentContainerStyle={[styles.modal, {backgroundColor: theme.colors.surfaceVariant}]}>
          <Text style={styles.modalTitle}>{modalData.title}</Text>
          
          {/* <TextInput
            style={styles.input}
            placeholder={"Nome da Atividade"}
            value={modalData.title}
            readOnly
          /> */}
          <View style={styles.inputView}>
            <Text>Descrição</Text>
            <TextInput
              style={styles.input}
              placeholder={"Descrição"}
              value={modalData.description}
              mode="outlined"
              readOnly
            />
          </View>
          <View>
            <Text>Vezes ao dia</Text>
            <TextInput
              style={styles.input}
              placeholder={"Vezes ao Dia"}
              keyboardType="numeric"
              value={modalData.timesPerDay.toString()}
              readOnly
              mode="outlined"
            />
          </View>
          <View>
            <Text>Comentário</Text>
            <TextInput
              style={styles.input}
              placeholder={"Comente sobre essa atividade"}
              value={modalData.commentary}
              mode="outlined"
              onChangeText={text => setModalData({...modalData, commentary: text})}
            />
          </View>
          <TouchableOpacity 
          style={[styles.doneButton, {backgroundColor: theme.colors.primary}]}
          onPress={() => {
            try{
              markHabitCompleted(auth?.currentUser?.uid!, modalData.habitId)
              console.log("foi!");
            }catch(error){
              console.error(error)
              }
            }
          }
          >
            <Text>Concluir</Text>
          </TouchableOpacity>
        </Modal>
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
  modal: {
    padding: 20,
    borderRadius: 12,
    width: "90%",
    alignSelf: "center",
    gap: 16,
    position: "absolute",
    top: 100
  },
  input: {
    height: 40,
    padding: 10,
    width: "100%",
    // borderColor: "#f0b40fff",
    borderWidth: 1,
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 22,
    textAlign: "center",
    fontWeight: "bold"
  },
  inputView: {
    alignContent: "center"
  },
  doneButton: {
    padding: 10,
    alignSelf: "center",
    borderRadius: 8
  }
});
