import { useAuth } from "@/contexts/AuthContext";
import { validateRegisterForm } from "@/utils/validation";
import { useRouter } from "expo-router";
import {
  Alert,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useState } from "react";
import PasswordInput from "@/components/PasswordInput";
import Background from "@/components/Background";
import { Divider } from "react-native-paper";

export default function RegisterPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const [confirmPasswordError, setConfirmPasswordError] = useState<string>("");

  const { signUp } = useAuth();
  const router = useRouter();

  const clearErrors = () => {
    setEmailError("");
    setPasswordError("");
    setConfirmPasswordError("");
  };

  const handleRegister = async () => {
    clearErrors();
    setLoading(true);

    const validation = validateRegisterForm(email, password, confirmPassword);

    if (!validation.isValid) {
      validation.errors.forEach((error) => {
        if (error.includes("E-mail")) {
          setEmailError(error);
        } else if (error.includes("Confirmação")) {
          setConfirmPasswordError(error);
        } else if (error.includes("Senha") || error.includes("senha")) {
          setPasswordError(error);
        }
      });
      setLoading(false);
      return;
    }

    try {
      console.log("Register: Starting sign up for:", email);
      await signUp(email, password);
      console.log(
        "Register: Sign up completed, auth state will trigger UI update"
      );
    } catch (error: any) {
      let errorMessage = "Erro desconhecido";
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "Este e-mail já está em uso";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "E-mail inválido";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Senha muito fraca";
      } else if (error.message) {
        errorMessage = error.message;
      }

      Alert.alert("Erro de Registro", errorMessage);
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

        <View style={styles.inputContainer}>
          <TextInput
            inputMode="text"
            placeholder="Repita sua Senha"
            style={[
              styles.input,
              confirmPasswordError ? styles.inputError : null,
            ]}
            value={confirmPassword}
            onChangeText={(value) => {
              setConfirmPassword(value);
              if (confirmPasswordError) setConfirmPasswordError("");
            }}
            secureTextEntry
            editable={!loading}
          />
          {confirmPasswordError ? (
            <Text style={styles.errorText}>{confirmPasswordError}</Text>
          ) : null}
        </View>
        <TextInput
          style={styles.input}
          inputMode="email"
          placeholder="Digite seu E-mail"
          autoComplete="email"
          enterKeyHint="next"
          value={email}
          onChangeText={setEmail}
        />
        <PasswordInput
          password={password}
          setPassword={setPassword}
          inputStyles={styles.input}
        />
        <PasswordInput
          password={confirmPassword}
          setPassword={setConfirmPassword}
          inputStyles={styles.input}
        />
      </View>

      <TouchableOpacity
        style={[
          styles.registerButton,
          loading ? styles.registerButtonDisabled : null,
        ]}
        activeOpacity={0.5}
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.registerButtonText}>
          {loading ? "Registrando..." : "Registrar-se"}
        </Text>
      </TouchableOpacity>
      <View style={styles.dividerView}>
        <Divider />
        <Text style={{ color: "#c1c1c1" }}>ou</Text>
        <Divider />
      </View>
      <View style={{ flexDirection: "row", gap: 3 }}>
        <Text>Já possui conta?</Text>
        <TouchableOpacity onPress={() => router.navigate("/login")}>
          <Text style={{ fontWeight: "700" }}>Faça login</Text>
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
  registerButton: {
    minWidth: 120,
    alignItems: "center",
    padding: 12,
    backgroundColor: "#f0b40fff",
    borderRadius: 8,
    marginBottom: 20,
  },
  registerButtonDisabled: {
    backgroundColor: "#d1d5db",
    opacity: 0.6,
  },
  registerButtonText: {
    color: "#000",
    fontWeight: "600",
  },
  enterWithGoogle: {
    borderWidth: 2,
    borderColor: "#f0b40fff",
  },
  dividerView: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 20,
  },
});
