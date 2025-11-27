// app/(tabs)/ayuda.tsx
import { GEMINI_API_KEY } from "@/scripts/geminiConfig";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

type ChatMessage = {
  id: string;
  from: "user" | "ai";
  text: string;
};

export default function AyudaScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      from: "ai",
      text:
        "Hola, soy el asistente IA de ELITE. " +
        "Pregúntame sobre reportes, evaluaciones o ciclos de entrenamiento (macrociclos, mesociclos, microciclos).",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    const question = input.trim();
    if (!question || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      from: "user",
      text: question,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const payload = {
        contents: [
          {
            parts: [
              {
                text:
                  "Eres un asistente experto en ELITE Performance System. " +
                  "Responde en español de manera clara y breve sobre reportes, evaluaciones y ciclos de entrenamiento. " +
                  "Pregunta: " + question,
              },
            ],
          },
        ],
      };

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        console.error("Error:", res.status, await res.text());
        throw new Error("Error al conectar con Gemini");
      }

      const data = await res.json();

      const aiText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ??
        "No pude generar una respuesta.";

      const aiMsg: ChatMessage = {
        id: Date.now().toString() + "-ai",
        from: "ai",
        text: aiText,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString() + "-error",
          from: "ai",
          text:
            "Error conectando con Gemini. Revisa la API key o tu conexión.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Asistente IA</Text>
        <Text style={styles.subtitle}>
          Pregunta sobre reportes, evaluaciones o ciclos de entrenamiento.
        </Text>

        <ScrollView style={styles.chat}>
          {messages.map((m) => (
            <View
              key={m.id}
              style={[
                styles.bubble,
                m.from === "user" ? styles.bubbleUser : styles.bubbleAI,
              ]}
            >
              <Text
                style={[
                  styles.bubbleText,
                  m.from === "user"
                    ? styles.bubbleTextUser
                    : styles.bubbleTextAI,
                ]}
              >
                {m.text}
              </Text>
            </View>
          ))}

          {loading && (
            <View style={[styles.bubble, styles.bubbleAI, styles.loadingRow]}>
              <ActivityIndicator size="small" color="#fff" />
              <Text style={[styles.bubbleText, styles.bubbleTextAI]}>
                Pensando...
              </Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Escribe tu pregunta..."
            placeholderTextColor="#6B7280"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={handleSend}
          />
          <TouchableOpacity
            style={styles.sendButton}
            onPress={handleSend}
            disabled={loading}
          >
            <Text style={styles.sendButtonText}>Enviar</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 16,
  },
  card: {
    flex: 1,
    backgroundColor: "#0F172A",
    borderRadius: 16,
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E5E7EB",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    color: "#9CA3AF",
    textAlign: "center",
    marginBottom: 10,
  },
  chat: {
    flex: 1,
    marginVertical: 10,
  },
  bubble: {
    maxWidth: "80%",
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginVertical: 4,
  },
  bubbleUser: {
    alignSelf: "flex-end",
    backgroundColor: "#38BDF8",
  },
  bubbleAI: {
    alignSelf: "flex-start",
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1F2937",
  },
  bubbleText: { fontSize: 13 },
  bubbleTextUser: { color: "#0F172A" },
  bubbleTextAI: { color: "#E5E7EB" },
  loadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: "#020617",
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#1F2937",
    paddingHorizontal: 14,
    paddingVertical: 8,
    color: "#fff",
  },
  sendButton: {
    backgroundColor: "#38BDF8",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  sendButtonText: { color: "#0F172A", fontWeight: "bold" },
});
