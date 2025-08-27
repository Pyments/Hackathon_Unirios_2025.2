import React, { useState, useRef, useEffect } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
} from "react-native";
import {
  Text,
  Surface,
  useTheme,
  Avatar,
  IconButton,
} from "react-native-paper";
import Animated, {
  FadeInUp,
  SlideInRight,
  SlideInLeft,
} from "react-native-reanimated";
import { router } from "expo-router";

const AnimatedSurface = Animated.createAnimatedComponent(Surface);

export default function GroupChatScreen() {
  const theme = useTheme();
  const scrollViewRef = useRef<ScrollView>(null);
  const [message, setMessage] = useState("");

  const chatMessages = [
    {
      id: 1,
      sender: "Ana Silva",
      message: "Bom dia pessoal! Como estão hoje?",
      time: "08:15",
      isMe: false,
      avatar: "",
      color: "#FF6B6B",
    },
    {
      id: 2,
      sender: "Você",
      message: "Bom dia Ana! Estou bem, obrigada! E você?",
      time: "08:17",
      isMe: true,
      color: theme.colors.primary,
    },
    {
      id: 3,
      sender: "João Santos",
      message: "Oi gente! Acabei de fazer minha meditação da manhã",
      time: "08:20",
      isMe: false,
      avatar: "",
      color: "#4ECDC4",
    },
    {
      id: 4,
      sender: "Ana Silva",
      message: "Que ótimo João! Eu também fiz a minha de hoje",
      time: "08:22",
      isMe: false,
      avatar: "",
      color: "#FF6B6B",
    },
    {
      id: 5,
      sender: "Maria Costa",
      message: "Vocês viram que a gente tem uma nova atividade em grupo hoje?",
      time: "08:25",
      isMe: false,
      avatar: "",
      color: "#45B7D1",
    },
    {
      id: 6,
      sender: "Você",
      message: "Vi que é uma caminhada no parque. Que horas vocês querem ir?",
      time: "08:27",
      isMe: true,
      color: theme.colors.primary,
    },
    {
      id: 7,
      sender: "João Santos",
      message: "Vamos umas 16h? O sol não vai estar tão forte.",
      time: "08:30",
      isMe: false,
      avatar: "",
      color: "#4ECDC4",
    },
    {
      id: 8,
      sender: "Ana Silva",
      message: "16h tá massa para mim",
      time: "08:32",
      isMe: false,
      avatar: "",
      color: "#FF6B6B",
    },
    {
      id: 9,
      sender: "Maria Costa",
      message: "Combinado então! Vamos nos encontrar na praça",
      time: "08:35",
      isMe: false,
      avatar: "",
      color: "#45B7D1",
    },
    {
      id: 10,
      sender: "Você",
      message:
        "Beleza! Faz tempo que a gente não faz uma atividade todos juntos",
      time: "08:37",
      isMe: true,
      color: theme.colors.primary,
    },
    {
      id: 11,
      sender: "João Santos",
      message: "Verdade! A última foi aquela sessão de yoga no mês passado",
      time: "08:40",
      isMe: false,
      avatar: "",
      color: "#4ECDC4",
    },
    {
      id: 12,
      sender: "Ana Silva",
      message: "Ah sim! Foi muito bom.",
      time: "08:42",
      isMe: false,
      avatar: "",
      color: "#FF6B6B",
    },
    {
      id: 13,
      sender: "Maria Costa",
      message: "É isso que eu amo neste grupo. Sempre nos motivamos",
      time: "08:45",
      isMe: false,
      avatar: "",
      color: "#45B7D1",
    },
    {
      id: 14,
      sender: "Você",
      message:
        "Sim! Vocês são os melhores. Sem vocês eu não teria chegado aos 35 dias de sequência",
      time: "08:47",
      isMe: true,
      color: theme.colors.primary,
    },
    {
      id: 15,
      sender: "João Santos",
      message: "Parabéns pela sequência! Você está mandando bem!!!",
      time: "08:50",
      isMe: false,
      avatar: "",
      color: "#4ECDC4",
    },
    {
      id: 16,
      sender: "Ana Silva",
      message:
        "Nossa, 35 dias! Isso é incrível! Você vai conseguir chegar aos 100 dias com certeza",
      time: "08:52",
      isMe: false,
      avatar: "",
      color: "#FF6B6B",
    },
    {
      id: 17,
      sender: "Maria Costa",
      message: "Concordo! E quando chegar lá, vamos fazer uma festa!",
      time: "08:55",
      isMe: false,
      avatar: "",
      color: "#45B7D1",
    },
    {
      id: 18,
      sender: "Você",
      message: "Hahaha adorei a ideia! Vocês são demais mesmo",
      time: "08:57",
      isMe: true,
      color: theme.colors.primary,
    },
    {
      id: 19,
      sender: "João Santos",
      message: "Pessoal, tenho que sair agora mas nos vemos às 16h! Até mais",
      time: "09:00",
      isMe: false,
      avatar: "",
      color: "#4ECDC4",
    },
    {
      id: 20,
      sender: "Ana Silva",
      message: "Tchau João! Até às 16h",
      time: "09:01",
      isMe: false,
      avatar: "",
      color: "#FF6B6B",
    },
    {
      id: 21,
      sender: "Maria Costa",
      message:
        "Até logo! Vou aproveitar para fazer minha sessão de respiração agora",
      time: "09:03",
      isMe: false,
      avatar: "",

      color: "#45B7D1",
    },
    {
      id: 22,
      sender: "Você",
      message:
        "Boa ideia Maria! Eu também vou fazer a minha. Nos vemos mais tarde pessoal!",
      time: "09:05",
      isMe: true,
      color: theme.colors.primary,
    },
  ];

  useEffect(() => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: false });
    }, 0);
  }, []);

  const messages = (msg: any, index: number) => {
    const isMe = msg.isMe;
    const AnimationComponent = isMe ? SlideInRight : SlideInLeft;

    return (
      <Animated.View
        key={msg.id}
        entering={AnimationComponent.duration(250).delay(index * 20)}
        style={[
          styles.messageContainer,
          isMe ? styles.myMessageContainer : styles.otherMessageContainer,
        ]}
      >
        {!isMe && (
          <Avatar.Image
            size={32}
            source={{ uri: msg.avatar }}
            style={styles.avatar}
          />
        )}

        <AnimatedSurface
          elevation={0}
          style={[
            styles.messageBubble,
            {
              backgroundColor: isMe ? msg.color : msg.color + "20",
              borderColor: msg.color,
            },
          ]}
        >
          {!isMe && (
            <Text style={[styles.senderName, { color: msg.color }]}>
              {msg.sender}
            </Text>
          )}
          <Text
            style={[
              styles.messageText,
              { color: isMe ? "#FFFFFF" : theme.colors.onSurface },
            ]}
          >
            {msg.message}
          </Text>
          <Text
            style={[
              styles.messageTime,
              { color: isMe ? "#FFFFFF90" : theme.colors.outline },
            ]}
          >
            {msg.time}
          </Text>
        </AnimatedSurface>
      </Animated.View>
    );
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Animated.View
        entering={FadeInUp.springify()}
        style={[
          styles.header,
          { backgroundColor: theme.colors.primaryContainer },
        ]}
      >
        <View style={styles.headerContent}>
          <IconButton
            icon="arrow-left"
            size={24}
            iconColor={theme.colors.onPrimaryContainer}
            onPress={() => router.back()}
          />
          <View style={styles.headerInfo}>
            <Text
              style={[
                styles.groupName,
                { color: theme.colors.onPrimaryContainer },
              ]}
            >
              Família
            </Text>
            <Text style={[styles.groupStatus, { color: theme.colors.outline }]}>
              3 de 4 membros ativos
            </Text>
          </View>
          <IconButton
            icon="dots-vertical"
            size={24}
            iconColor={theme.colors.onPrimaryContainer}
            onPress={() => console.log("Group options")}
          />
        </View>
      </Animated.View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {chatMessages.map((message, index) => messages(message, index))}
      </ScrollView>

      <Animated.View
        entering={FadeInUp.springify()}
        style={[
          styles.inputContainer,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        <Surface
          style={[
            styles.inputSurface,
            { backgroundColor: theme.colors.surfaceVariant },
          ]}
        >
          <TextInput
            style={[styles.textInput, { color: theme.colors.onSurfaceVariant }]}
            placeholder="Digite sua mensagem..."
            placeholderTextColor={theme.colors.outline}
            value={message}
            onChangeText={setMessage}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[
              styles.sendButton,
              { backgroundColor: theme.colors.primary },
            ]}
            disabled={!message.trim()}
          >
            <IconButton icon="send" size={20} iconColor="#FFFFFF" />
          </TouchableOpacity>
        </Surface>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 8,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerInfo: {
    flex: 1,
    marginLeft: 8,
  },
  groupName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  groupStatus: {
    fontSize: 12,
    marginTop: 2,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesContent: {
    paddingVertical: 16,
    gap: 12,
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  myMessageContainer: {
    justifyContent: "flex-end",
  },
  otherMessageContainer: {
    justifyContent: "flex-start",
  },
  avatar: {
    marginBottom: 4,
  },
  messageBubble: {
    maxWidth: "75%",
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  senderName: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
    marginBottom: 4,
  },
  messageTime: {
    fontSize: 11,
    textAlign: "right",
  },
  inputContainer: {
    padding: 16,
  },
  inputSurface: {
    flexDirection: "row",
    alignItems: "flex-end",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    maxHeight: 100,
    paddingVertical: 8,
  },
  sendButton: {
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
