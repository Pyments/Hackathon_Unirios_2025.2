import Divider from "@/components/Divider";
import { useAuth } from "@/contexts/AuthContext";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

// import { LinearGradient } from "expo-linear-gradient"

const router = useRouter();

export default function LoginPage() {
  const [email,setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { signIn } = useAuth();

  const handleLogin = async () => {
    try {
      await signIn(email, password);
      router.navigate("/");
    } catch (error: any) {
      Alert.alert("Erro de Login", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* <LinearGradient
        colors={["#f0b40fff", "transparent"]}
      /> */}
      <View style={styles.logoView}>
        <Image source={require("../../assets/images/logo.png")} style={styles.logo} />
        <Text style={styles.logoText}>Tranquili</Text>
      </View>
      <View style={styles.inputView}>
        <TextInput 
          style={styles.input}
          inputMode="email"
          placeholder="Digite seu E-mail"
          autoComplete="email"
          enterKeyHint="next"
          value={email}
          onChangeText={value => setEmail(value)}
        />      
        <TextInput
          inputMode="text"
          placeholder="Digite sua Senha"
          style={styles.input}
          value={password}
          onChangeText={value => setPassword(value)}
          secureTextEntry
        />
      </View>
      <TouchableOpacity
        style={styles.loginButton}
        activeOpacity={0.5}
        onPress={handleLogin}
        >
        <Text>Login</Text>
      </TouchableOpacity>
      <View style={styles.dividerView}>
        <Divider />
        <Text style={{color: "#c1c1c1"}}>ou</Text>
        <Divider />
      </View>
      <View style={styles.googleButton}>
        <FontAwesome name="google" size={24} color={"back"} />
        <Text>Entre com o Google</Text>
      </View>
      <View style={{flexDirection: "row", gap: 3}}>
        <Text>Não possui conta?</Text>
        <TouchableOpacity onPress={() => router.navigate("/register")}>
          <Text style={{fontWeight: "700"}}>Registre-se</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 25,
    padding: 20,
    alignItems: "center",
    justifyContent: "center"
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  logoView: {
    alignItems: "center",
    marginBottom: 20
  },
  logo: {
    width: 100,
    height: 100,
  },
  logoText: {
    fontSize: 24,
  },
  inputView: {
    width: "100%",
    gap: 10,
    marginBottom: 30,
  },
  input: {
    height: 40,
    padding: 10,
    width: "100%",
    borderStyle: "solid",
    borderColor: "#f0b40fff",
    borderWidth: 1,
    borderRadius: 8
  },
  loginButton: {
    width: 80,
    alignItems: "center",
    padding: 10,
    backgroundColor: "#f0b40fff",
    borderRadius: 8,
    marginBottom: 20
  },
  enterWithGoogle: {
    borderWidth: 2,
    borderColor: "#f0b40fff",
  },
  dividerView: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 20
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    gap: 8,
    borderColor: "#f0b40fff",
    marginVertical: 20
  }
});
