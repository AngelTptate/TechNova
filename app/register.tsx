import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function RegisterScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Registro (demo)</Text>
        <Text style={styles.text}>
          Por ahora el acceso a la plataforma se hace con un usuario local fijo
          definido en la app (sin conexión a base de datos).
        </Text>

        <Text style={styles.sectionTitle}>Credenciales de prueba</Text>
        <View style={styles.codeBox}>
          <Text style={styles.codeLine}>Correo: admin@sams.com</Text>
          <Text style={styles.codeLine}>Contraseña: 123456</Text>
        </View>

        <Text style={styles.textSmall}>
          Puedes cambiar estos datos en el archivo <Text style={styles.mono}>app/_layout.tsx</Text> (const{" "}
          <Text style={styles.mono}>LOCAL_USER</Text>).
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => router.replace("/login")}>
          <Text style={styles.buttonText}>Volver al login</Text>
        </TouchableOpacity>
      </View>
    </View>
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
  title: { fontSize: 22, fontWeight: "bold", color: "#E5E7EB", textAlign: "center", marginBottom: 8 },
  text: { fontSize: 14, color: "#D1D5DB", textAlign: "center" },
  sectionTitle: { fontSize: 16, fontWeight: "600", color: "#F9FAFB", marginTop: 12, marginBottom: 4 },
  codeBox: {
    backgroundColor: "#020617",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  codeLine: { color: "#F9FAFB", fontFamily: "monospace", fontSize: 14 },
  textSmall: { fontSize: 12, color: "#9CA3AF", marginTop: 8 },
  mono: { fontFamily: "monospace" },
  button: {
    backgroundColor: "#38BDF8",
    paddingVertical: 10,
    borderRadius: 999,
    marginTop: 16,
  },
  buttonText: { color: "#0F172A", textAlign: "center", fontWeight: "bold", fontSize: 15 },
});
