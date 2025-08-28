import { auth } from "@/FirebaseConfig";
import { createUserHabit } from "@/services/habitsService";
import { Habit } from "@/types/Habit";
import { useState } from "react";
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { Card, FAB, MD3Theme, Modal, Snackbar, Text, TextInput, useTheme } from "react-native-paper";
import Animated, { FadeInDown } from "react-native-reanimated";

type PresetComponentProps = {
  name: string,
  type: "Meditação" | "Mindfulness" | "Exercícios Físicos" | "Respiração Diafragmática",
  description: string,
  image?: any,
  scoreValue?: number,
  creationTimestamp?: Date
  completionTimestamp?: Date,
  recurring?: boolean,
  completed?: boolean,
  theme: MD3Theme
}

const AnimatedCard = Animated.createAnimatedComponent(Card);

const PresetComponent = ({name, description, image, type, scoreValue,creationTimestamp, completionTimestamp, recurring, completed, theme } : PresetComponentProps) => {
  return (
    <AnimatedCard style={styles.card} mode="contained">
      <TouchableOpacity>
          <Card.Content style={styles.content}>
            <Image source={{uri:image}} style={{ width: 100, height: 100, borderRadius: 8, objectFit: "cover"}} />
            <View style={styles.textView}>
              <Text
                variant="headlineMedium"
                style={[styles.title, { color: theme.colors.onSurface }]}
              >
                {name}
              </Text>
              <Text
                variant="bodyLarge"
                style={[
                  styles.subtitle,
                  { color: theme.colors.onSurfaceVariant },
                ]}
              >
                {description}
              </Text>
            </View>
          </Card.Content>
      </TouchableOpacity>
      </AnimatedCard>
  );
}

export default function ActivityScreen() {
  const [activityName, setActivityName] = useState("");
  const [activityDescription, setActivityDescription] = useState("");
  const [activityTimesPerDay, setActivityTimesPerDay] = useState<string>("1");
  const [visible, setVisible] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const theme = useTheme();
  const showModal = () => setVisible(true);
  const hideModal = () => setVisible(false);

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Animated.View entering={FadeInDown.delay(200).springify()} style={{ gap: 20 }}>
        <ScrollView>
        {/* <AnimatedCard style={styles.card} mode="contained">
          <Card.Content style={styles.content}>
            <Text
              variant="headlineMedium"
              style={[styles.title, { color: theme.colors.onSurface }]}
            >
              Atividades
            </Text>
            <Text
              variant="bodyLarge"
              style={[
                styles.subtitle,
                { color: theme.colors.onSurfaceVariant },
              ]}
            >
              Gerencie suas atividades diárias
            </Text>
          </Card.Content>
        </AnimatedCard> */}
        <PresetComponent
          name={"Meditação"}
          description={"Encontre calma interior e clareza"}
          image={"https://cdn.pixabay.com/photo/2023/10/14/09/19/meditation-8314420_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
          <PresetComponent
          name={"Mindfulness"}
          description={"Viva o momento presente e nada mais!"}
          image={"https://cdn.pixabay.com/photo/2021/12/02/22/02/mental-6841357_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
          <PresetComponent
          name={"Exercícios Físicos"}
          description={"Energia, saúde e disposição"}
          image={"https://cdn.pixabay.com/photo/2021/10/09/16/38/gym-6694666_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Respiração Diafragmática"}
          description={"Calme a mente e oxigene o corpo"}
          image={"https://cdn.pixabay.com/photo/2020/02/22/07/36/respiratory-system-4869736_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Leitura"}
          description={"Que tal ler sobre..."}
          image={"https://cdn.pixabay.com/photo/2022/01/15/21/57/imagination-6940837_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Pilates"}
          description={"Fortaleça seu corpo e melhore sua postura!"}
          image={"https://cdn.pixabay.com/photo/2020/10/31/11/21/yin-and-yang-5700930_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Yoga"}
          description={"Conecte mente e corpo, cultivando equilíbrio"}
          image={"https://cdn.pixabay.com/photo/2020/11/03/13/04/yoga-5709767_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         {/* <PresetComponent
          name={"Hit Box"}
          description={""}
          image={"https://cdn.pixabay.com/photo/2022/01/15/21/57/imagination-6940837_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         /> */}
         <PresetComponent
          name={"Jardinagem"}
          description={"Hoje irei plantar..."}
          image={"https://cdn.pixabay.com/photo/2020/10/18/20/43/plant-5666125_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Artes Visuais"}
          description={"Que tal pintar sobre..."}
          image={"https://cdn.pixabay.com/photo/2022/08/12/18/28/woman-7382243_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Dança Livre"}
          description={"Hoje tentarei dançar..."}
          image={"https://cdn.pixabay.com/photo/2022/08/30/00/24/jump-7420029_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Escrita Criativa"}
          description={"Essa é a história de um..."}
          image={"https://cdn.pixabay.com/photo/2021/05/08/10/40/pen-6238177_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Estudos"}
          description={"c² = a² + b²"}
          image={"https://cdn.pixabay.com/photo/2019/12/01/10/22/teacher-4665128_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Ciclismo"}
          description={"Ciclismo é uma ótima atividade física"}
          image={"https://cdn.pixabay.com/photo/2024/02/24/04/04/bike-8593212_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Alongamento"}
          description={"Alongar faz bem aos músculos!"}
          image={"https://cdn.pixabay.com/photo/2022/01/16/14/24/yoga-6942198_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Diário de Gratidão"}
          description={"Hoje sou grato por..."}
          image={"https://cdn.pixabay.com/photo/2021/05/08/10/39/notebook-6238167_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Sono de Qualidade"}
          description={"7~8 Horas ao dia!"}
          image={"https://img.freepik.com/free-vector/man-sleeping-with-stars-scene_603843-3611.jpg"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Hidratação"}
          description={"2L ao dia!"}
          image={"https://cdn.pixabay.com/photo/2022/07/12/14/33/bottle-7317511_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
         <PresetComponent
          name={"Atividade Voluntária"}
          description={"Hoje quero ajudar..."}
          image={"https://cdn.pixabay.com/photo/2025/05/06/11/38/caregiver-9582527_640.png"}
          type={"Meditação"}
          scoreValue={10}
          theme={theme}
         />
      </ScrollView>
      </Animated.View>
        <FAB icon={"plus"} style={styles.fab} onPress={showModal} />
        <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={[styles.modal, {backgroundColor: theme.colors.surfaceVariant}]}>
          <Text style={styles.modalTitle}>Nova Atividade</Text>
          <TextInput
            style={styles.input}
            placeholder={"Nome da Atividade"}
            value={activityName}
            onChangeText={text => setActivityName(text)}
          />
          <TextInput
            style={styles.input}
            placeholder={"Descrição"}
            value={activityDescription}
            onChangeText={text => setActivityDescription(text)}
          />
          <TextInput
            style={styles.input}
            placeholder={"Vezes ao Dia"}
            value={activityTimesPerDay}
            keyboardType="numeric"
            onChangeText={setActivityTimesPerDay}
            
          />
          <TouchableOpacity 
          style={[styles.saveButton, {backgroundColor: theme.colors.primary}]}
          onPress={ async () => {
            const userHabit:Habit = {
              title: activityName,
              description: activityDescription,
              timesPerDay: parseInt(activityTimesPerDay || "0", 10),
              createdAt: new Date().toISOString(),
            };
            try{
              await createUserHabit(auth.currentUser?.uid!, userHabit);
              setVisible(false);
              setActivityName("");
              setActivityDescription("");
              setActivityTimesPerDay("1");
              setSnackbarVisible(true);
            } catch(error){
              console.error("error", error);
            }
          }}
          ><Text>Salvar</Text></TouchableOpacity>
        </Modal>
        <Snackbar
          visible={snackbarVisible}
          onDismiss={() => setSnackbarVisible(false)}
          duration={3000}
          style={{backgroundColor: theme.colors.primaryContainer}}
        >
          <Text style={{color: theme.colors.onPrimaryContainer}}>Hábito adicionado com sucesso!</Text>
        </Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  card: {
    borderRadius: 16,
    marginVertical: 15
  },
  content: {
    padding: 32,
    alignItems: "center",
    flexDirection: "row",
    gap: 20,
    flexWrap: "wrap"
  },
  textView: {
    flex: 1,
    height: "100%"
  },
  title: {
    fontSize: 19,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    flexWrap: "wrap",
    fontSize: 14
  },
  fab: {
    position: "absolute",
    bottom:25,
    right: 15,
    backgroundColor: "#f0b40fff",
    color: "#fff"
  },
  modal: {
    padding: 20,
    borderRadius: 8,
    width: "90%",
    alignSelf: "center",
    gap: 8
  },
  modalTitle: {
    fontSize: 24,
    textAlign: "center"
  },
  input: {
    height: 40,
    padding: 10,
    width: "100%",
    borderStyle: "solid",
    borderColor: "#f0b40fff",
    borderWidth: 1,
    borderRadius: 8,
  },
  saveButton: {
    padding: 10,
    alignSelf: "center",
    borderRadius: 8
  }
});
