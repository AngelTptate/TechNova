// app/register.tsx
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

export default function RegisterScreen() {
  const router = useRouter();
  const { register } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async () => {
    setError("");
    setSuccess("");

    if (!email.trim() || !password || !confirm) {
      setError("Completa todos los campos.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    if (password !== confirm) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    const result = await register(email, password);

    if (!result.ok) {
      setError(result.error || "No se pudo registrar el usuario.");
      return;
    }

    setSuccess("Usuario registrado correctamente. Ahora puedes iniciar sesión.");
    setEmail("");
    setPassword("");
    setConfirm("");

    setTimeout(() => {
      router.replace("/login");
    }, 900);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Registro</Text>
        <Text style={styles.subtitle}>
          Crea una cuenta local en este dispositivo (sin base de datos externa).
        </Text>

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

        <TextInput
          placeholder="Confirmar contraseña"
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          secureTextEntry
          value={confirm}
          onChangeText={setConfirm}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}
        {success ? <Text style={styles.success}>{success}</Text> : null}

        <View style={styles.rowButtons}>
          <TouchableOpacity style={styles.buttonSecondary} onPress={() => router.replace("/login")}>
            <Text style={styles.buttonSecondaryText}>Volver al login</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonPrimary} onPress={handleRegister}>
            <Text style={styles.buttonPrimaryText}>Registrar</Text>
          </TouchableOpacity>
        </View>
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
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#E5E7EB", textAlign: "center", marginBottom: 4 },
  subtitle: { fontSize: 13, color: "#9CA3AF", textAlign: "center", marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: "#1F2937",
    backgroundColor: "#020617",
    padding: 12,
    borderRadius: 10,
    color: "#F9FAFB",
    marginTop: 6,
  },
  rowButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  buttonPrimary: {
    flex: 1,
    backgroundColor: "#38BDF8",
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
  },
  buttonPrimaryText: {
    color: "#0F172A",
    fontWeight: "bold",
    fontSize: 15,
  },
  buttonSecondary: {
    flex: 1,
    backgroundColor: "#1E293B",
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  buttonSecondaryText: {
    color: "#E5E7F0",
    fontWeight: "bold",
    fontSize: 14,
  },
  error: { color: "#F97373", textAlign: "center", marginTop: 8, fontSize: 13 },
  success: { color: "#4ADE80", textAlign: "center", marginTop: 8, fontSize: 13 },
});
