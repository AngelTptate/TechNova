import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
    Animated,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

// Tipo para evitar errores con LinearGradient
type CardData = {
  id: number;
  title: string;
  description: string;
  route: string;
  icon: string;
  gradient: string[]; // Colores del gradiente
};

// Tarjetas del dashboard
const CARDS_DATA: CardData[] = [
  {
    id: 1,
    title: "MACROCICLO",
    description: "Planificación anual estratégica",
    route: "/macrociclo",
    icon: "🎯",
    gradient: ["#2D3748", "#4A5568"],
  },
  {
    id: 2,
    title: "MESOCICLO",
    description: "Ciclos de 4-6 semanas",
    route: "/mesociclo",
    icon: "📊",
    gradient: ["#2563EB", "#3B82F6"],
  },
  {
    id: 3,
    title: "MICROCICLO",
    description: "Programación semanal",
    route: "/microciclo",
    icon: "⚡",
    gradient: ["#15803D", "#4ADE80"],
  },
  {
    id: 4,
    title: "EVALUACIONES",
    description: "Métricas y progreso",
    route: "/evaluaciones",
    icon: "📈",
    gradient: ["#92400E", "#F97316"],
  },
  {
    id: 5,
    title: "REPORTES",
    description: "Análisis avanzados",
    route: "/reportes",
    icon: "🔍",
    gradient: ["#0E7490", "#06B6D4"],
  },
  {
    id: 6,
    title: "PERFIL",
    description: "Configuración del usuario",
    route: "/(tabs)/perfil",
    icon: "👤",
    gradient: ["#4C1D95", "#7C3AED"],
  },
  {
  id: 7,
  title: "ASISTENTE IA",
  description: "Preguntas sobre reportes y ciclos",
  route: "/(tabs)/ayuda",
  icon: "🤖",
  gradient: ["#0F766E", "#14B8A6"],
},

];

export default function HomeTabsScreen() {
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 450,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            { opacity: fadeAnim, transform: [{ translateY }] },
          ]}
        >
          <Text style={styles.title}>ELITE</Text>
          <Text style={styles.subtitle}>Performance System</Text>
        </Animated.View>

        {/* Tarjetas */}
        <View style={styles.grid}>
          {CARDS_DATA.map((card) => (
            <TouchableOpacity
              key={card.id}
              onPress={() => router.push(card.route as any)}
              style={styles.cardWrapper}
              activeOpacity={0.92}
            >
              <LinearGradient
                colors={card.gradient as any}
                style={styles.card}
              >
                <Text style={styles.cardIcon}>{card.icon}</Text>

                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>{card.title}</Text>
                  <Text style={styles.cardDescription}>
                    {card.description}
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  scroll: {
    padding: 20,
    paddingBottom: 60,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#E2E8F0",
  },
  subtitle: {
    marginTop: 4,
    color: "#94A3B8",
  },
  grid: {
    flexDirection: "column",
    gap: 16,
  },
  cardWrapper: {
    width: "100%",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 16,
  },
  cardIcon: {
    fontSize: 30,
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "white",
  },
  cardDescription: {
    color: "#E5E7EB",
    marginTop: 3,
    fontSize: 13,
  },
});
