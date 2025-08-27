import { auth } from "@/FirebaseConfig";
import { validateLoginForm } from "@/utils/validation";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  Alert,
  Image,
  TextInput,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import Background from "@/components/Background";
import { signInWithEmailAndPassword } from "firebase/auth";
import PasswordInput from "@/components/PasswordInput";

export default function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");

  const router = useRouter();

  const signIn = async () => {
    try {
      const user = await signInWithEmailAndPassword(auth, email, password);
      if (user) router.replace("/(tabs)");
    } catch (error) {
      console.error(error);
      alert("Sign in failed: " + error);
    }
  };

  const clearErrors = () => {
    setEmailError("");
    setPasswordError("");
  };

  const handleLogin = async () => {
    clearErrors();
    setLoading(true);

    const validation = validateLoginForm(email, password);

    if (!validation.isValid) {
      validation.errors.forEach((error) => {
        if (error.includes("E-mail")) {
          setEmailError(error);
        } else if (error.includes("Senha")) {
          setPasswordError(error);
        }
      });
      setLoading(false);
      return;
    }

    const timeoutId = setTimeout(() => {
      setLoading(false);
      Alert.alert("Timeout", "Login demorou muito. Tente novamente.");
    }, 15000);

    try {
      await signIn();
      clearTimeout(timeoutId);
    } catch (error: any) {
      clearTimeout(timeoutId);
      let errorMessage = "Erro desconhecido";

      if (error.code === "auth/user-not-found") {
        errorMessage = "Usuário não encontrado";
      } else if (error.code === "auth/wrong-password") {
        errorMessage = "Senha incorreta";
      } else if (error.message) {
        errorMessage = error.message;
      }

      Alert.alert("Erro de Login", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Background />
      <View style={styles.logoView}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />
        <Text style={styles.logoText}>Tranquili</Text>
      </View>
      <View style={styles.inputView}>
        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, emailError ? styles.inputError : null]}
            inputMode="email"
            placeholder="Digite seu E-mail"
            autoComplete="email"
            enterKeyHint="next"
            value={email}
            onChangeText={(value) => {
              setEmail(value);
              if (emailError) setEmailError("");
            }}
            editable={!loading}
          />
          {emailError ? (
            <Text style={styles.errorText}>{emailError}</Text>
          ) : null}
        </View>

        <View style={styles.inputContainer}>
          <PasswordInput
            password={password}
            setPassword={(value: string) => {
              setPassword(value);
              if (passwordError) setPasswordError("");
            }}
            inputStyles={[
              styles.input,
              passwordError ? styles.inputError : null,
            ]}
            placeholder="Repita sua Senha"
            editable={!loading}
          />
          {passwordError ? (
            <Text style={styles.errorText}>{passwordError}</Text>
          ) : null}
        </View>
      </View>

      <TouchableOpacity
        style={[
          styles.loginButton,
          loading ? styles.loginButtonDisabled : null,
        ]}
        activeOpacity={0.5}
        // onPress={handleLogin}
        onPress={() => router.navigate("/(tabs)/activity")}
        disabled={loading}
      >
        <Text style={styles.loginButtonText}>
          {loading ? "Entrando..." : "Login"}
        </Text>
      </TouchableOpacity>
      <View style={styles.dividerView}></View>
      <View style={{ flexDirection: "row", gap: 3 }}>
        <Text>Não possui conta?</Text>
        <TouchableOpacity onPress={() => router.navigate("/register")}>
          <Text style={{ fontWeight: "700" }}>Registre-se</Text>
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
    justifyContent: "center",
  },
  logoView: {
    alignItems: "center",
    marginBottom: 20,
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
    gap: 15,
    marginBottom: 30,
  },
  inputContainer: {
    width: "100%",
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
  inputError: {
    borderColor: "#dc2626",
    borderWidth: 2,
  },
  errorText: {
    color: "#dc2626",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
  },
  loginButton: {
    minWidth: 100,
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f0b40fff",
    borderRadius: 8,
    marginBottom: 20,
  },
  loginButtonDisabled: {
    backgroundColor: "#d1d5db",
    opacity: 0.6,
  },
  loginButtonText: {
    color: "#000",
    fontWeight: "600",
  },
  dividerView: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 20,
  },
});
