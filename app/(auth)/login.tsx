import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Image, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import PasswordInput from "@/components/PasswordInput";
import Background from "@/components/Background";

const router = useRouter();

export default function LoginPage() {
  const [email,setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { signIn } = useAuth();

  const handleLogin = async () => {
    if (!password.length || !email.length){
      Alert.alert("Campos inválidos", "E-mail ou senha não podem estar em branco");
      return;
    }
    try {
      await signIn(email, password);
      router.navigate("/");
    } catch (error: any) {
      Alert.alert("Erro de Login", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Background />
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
        <PasswordInput 
        password={password}
        setPassword={setPassword}
        inputStyles={styles.input}
        />
      </View>
      <TouchableOpacity
        style={styles.loginButton}
        activeOpacity={0.5}
        onPress={handleLogin}
        >
        <Text>Login</Text>
      </TouchableOpacity>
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
  loginButton: {
    width: 80,
    alignItems: "center",
    padding: 10,
    backgroundColor: "#f0b40fff",
    borderRadius: 8,
    marginBottom: 20
  },
  input: {
    height: 40,
    padding: 10,
    width: "100%",
    borderStyle: "solid",
    borderColor: "#f0b40fff",
    borderWidth: 1,
    borderRadius: 8
  }
});
