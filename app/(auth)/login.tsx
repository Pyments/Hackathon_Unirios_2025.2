import Divider from "@/components/Divider";
import { useAuth } from "@/contexts/AuthContext";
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

export default function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");

  const { signIn } = useAuth();
  const router = useRouter();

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
      console.log("Login: Starting sign in for:", email);
      await signIn(email, password);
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
          <TextInput
            inputMode="text"
            placeholder="Digite sua Senha"
            style={[styles.input, passwordError ? styles.inputError : null]}
            value={password}
            onChangeText={(value) => {
              setPassword(value);
              if (passwordError) setPasswordError("");
            }}
            secureTextEntry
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
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.loginButtonText}>
          {loading ? "Entrando..." : "Login"}
        </Text>
      </TouchableOpacity>
      <View style={styles.dividerView}>
        <Divider />
        <Text style={{ color: "#c1c1c1" }}>ou</Text>
        <Divider />
      </View>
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
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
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
