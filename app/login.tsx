import { useAuth } from "@/AuthContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email.trim() || !password) {
      setError("Ingresa tu correo y contraseña.");
      return;
    }

    const ok = login(email, password);

    if (!ok) {
      setError("Usuario o contraseña incorrectos.");
      return;
    }

    setError("");
    router.replace("/(tabs)");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Inicia sesión</Text>
        <Text style={styles.subtitle}>Acceso con usuario local (sin BD)</Text>

        <TextInput
          placeholder="Correo electrónico"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          placeholder="Contraseña"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={styles.link}>Ver información de registro</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#020617" },
  card: {
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 24,
    gap: 12,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  title: { fontSize: 24, fontWeight: "bold", color: "#E5E7EB", textAlign: "center", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#9CA3AF", textAlign: "center", marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: "#1F2937",
    backgroundColor: "#020617",
    padding: 12,
    borderRadius: 10,
    color: "#F9FAFB",
  },
  button: {
    backgroundColor: "#38BDF8",
    paddingVertical: 12,
    borderRadius: 999,
    marginTop: 8,
  },
  buttonText: { color: "#0F172A", textAlign: "center", fontWeight: "bold", fontSize: 16 },
  link: { color: "#38BDF8", textAlign: "center", marginTop: 16 },
  error: { color: "#F97373", textAlign: "center", marginTop: 8, fontSize: 13 },
});
