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
  View
} from "react-native";

// Datos de las tarjetas - colores sutiles y profesionales
const CARDS_DATA = [
  {
    id: 1,
    title: "MACROCICLO",
    description: "Planificación anual estratégica",
    route: "/macrociclo",
    icon: "🎯",
    gradient: ["#2D3748", "#4A5568"]
  },
  {
    id: 2,
    title: "MESOCICLO", 
    description: "Ciclos de 4-6 semanas",
    route: "/mesociclo",
    icon: "📊",
    gradient: ["#2D5C7F", "#3F7FBF"]
  },
  {
    id: 3,
    title: "MICROCICLO",
    description: "Programación semanal",
    route: "/microciclo",
    icon: "⚡",
    gradient: ["#2E5935", "#3F7F4F"]
  },
  {
    id: 4,
    title: "EVALUACIONES",
    description: "Métricas y progreso",
    route: "/evaluaciones",
    icon: "📈",
    gradient: ["#7D4E2D", "#BF7F3F"]
  },
  {
    id: 5,
    title: "ATLETAS",
    description: "Gestión deportiva",
    route: "/atletas",
    icon: "👥",
    gradient: ["#5D2D7D", "#8F3FBF"]
  },
  {
    id: 6,
    title: "ANÁLISIS",
    description: "Reportes avanzados",
    route: "/reportes",
    icon: "🔍",
    gradient: ["#2D7D7D", "#3FBFBF"]
  }
];

// Datos de mesociclos activos
const MESOCICLOS_DATA = [
  { id: 1, name: "FUERZA MÁXIMA", weeks: 4, progress: 75, phase: "INTENSIDAD" },
  { id: 2, name: "POTENCIA", weeks: 3, progress: 50, phase: "TRANSICIÓN" },
  { id: 3, name: "RESISTENCIA", weeks: 4, progress: 25, phase: "VOLUMEN" },
];

// Datos de atletas destacados
const TOP_ATHLETES = [
  { id: 1, name: "Carlos Rodríguez", sport: "Atletismo", progress: 89 },
  { id: 2, name: "Ana Martínez", sport: "Natación", progress: 92 },
  { id: 3, name: "David Chen", sport: "Ciclismo", progress: 78 },
];

export default function Inicio() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleNavigate = (ruta: string) => {
    router.push(ruta);
  };

  const CardItem = ({ item }) => (
    <Animated.View style={{ opacity: fadeAnim, flex: 1, minWidth: "48%", marginBottom: 16 }}>
      <TouchableOpacity
        style={styles.cardContainer}
        onPress={() => handleNavigate(item.route)}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={item.gradient}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.cardContent}>
            <Text style={styles.cardIcon}>{item.icon}</Text>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );

  const MesocicloItem = ({ item }) => (
    <View style={styles.mesocicloCard}>
      <View style={styles.mesocicloHeader}>
        <View>
          <Text style={styles.mesocicloName}>{item.name}</Text>
          <Text style={styles.mesocicloPhase}>{item.phase}</Text>
        </View>
        <View style={styles.weeksBadge}>
          <Text style={styles.weeksText}>{item.weeks} SEM</Text>
        </View>
      </View>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${item.progress}%` }
            ]} 
          />
        </View>
        <Text style={styles.progressText}>{item.progress}%</Text>
      </View>
    </View>
  );

  const AthleteItem = ({ item }) => (
    <View style={styles.athleteCard}>
      <View style={styles.athleteAvatar}>
        <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
      </View>
      <View style={styles.athleteInfo}>
        <Text style={styles.athleteName}>{item.name}</Text>
        <Text style={styles.athleteSport}>{item.sport}</Text>
      </View>
      <View style={styles.athleteProgress}>
        <Text style={styles.progressPercent}>{item.progress}%</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      
      {/* Header Super Compacto */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>ELITE</Text>
          <Text style={styles.subtitle}>Performance System</Text>
        </View>
        <View style={styles.userBadge}>
          <Text style={styles.userText}>COACH</Text>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Dashboard Stats */}
        <View style={styles.dashboardStats}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>ATLETAS</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>SESIONES</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>86%</Text>
            <Text style={styles.statLabel}>EFICIENCIA</Text>
          </View>
        </View>

        {/* Módulos Principales - Grid con buen spacing */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>SISTEMA DE ENTRENAMIENTO</Text>
          <View style={styles.cardsGrid}>
            {CARDS_DATA.map((item) => (
              <CardItem key={item.id} item={item} />
            ))}
          </View>
        </View>

        {/* Contenido en 2 columnas */}
        <View style={styles.twoColumnLayout}>
          {/* Columna Izquierda - Mesociclos */}
          <View style={styles.column}>
            <View style={styles.sectionHeader}>
              <Text style={styles.columnTitle}>CICLOS ACTIVOS</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>VER TODOS</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.mesociclosGrid}>
              {MESOCICLOS_DATA.map((item) => (
                <MesocicloItem key={item.id} item={item} />
              ))}
            </View>
          </View>

          {/* Columna Derecha - Atletas Destacados */}
          <View style={styles.column}>
            <View style={styles.sectionHeader}>
              <Text style={styles.columnTitle}>TOP ATLETAS</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>VER TODOS</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.athletesGrid}>
              {TOP_ATHLETES.map((item) => (
                <AthleteItem key={item.id} item={item} />
              ))}
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>ACCIONES INMEDIATAS</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>➕</Text>
              <Text style={styles.actionText}>NUEVA SESIÓN</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📋</Text>
              <Text style={styles.actionText}>EVALUAR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionText}>ANALÍTICAS</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Status Bar */}
        <View style={styles.statusBar}>
          <Text style={styles.statusText}>
            CICLO ACTUAL: PREPARACIÓN GENERAL • PRÓXIMA EVALUACIÓN: 15 DÍAS
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
export { default } from "../login";


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: "#111827",
  },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 1.5,
  },
  subtitle: {
    fontSize: 10,
    color: "#6B7280",
    fontWeight: "600",
    letterSpacing: 0.8,
    marginTop: 1,
  },
  userBadge: {
    backgroundColor: "rgba(55, 65, 81, 0.5)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#374151",
  },
  userText: {
    fontSize: 9,
    color: "#9CA3AF",
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingTop: 0,
  },
  dashboardStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    gap: 8,
  },
  statCard: {
    alignItems: "center",
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.03)",
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  statNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 9,
    color: "#9CA3AF",
    fontWeight: "600",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#9CA3AF",
    marginBottom: 16,
    letterSpacing: 0.8,
  },
  cardsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  cardContainer: {
    borderRadius: 14,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    overflow: "hidden",
    flex: 1,
    minWidth: "48%",
  },
  gradient: {
    borderRadius: 14,
    padding: 16,
    height: 100,
    justifyContent: "center",
  },
  cardContent: {
    zIndex: 2,
  },
  cardIcon: {
    fontSize: 18,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 4,
    letterSpacing: 0.8,
  },
  cardDescription: {
    fontSize: 9,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "500",
    lineHeight: 12,
  },
  twoColumnLayout: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 30,
  },
  column: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  columnTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.8,
  },
  seeAllText: {
    fontSize: 9,
    color: "#6B7280",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  mesociclosGrid: {
    gap: 12,
  },
  mesocicloCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  mesocicloHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 10,
  },
  mesocicloName: {
    fontSize: 11,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  mesocicloPhase: {
    fontSize: 8,
    color: "#6B7280",
    fontWeight: "600",
  },
  weeksBadge: {
    backgroundColor: "rgba(55, 65, 81, 0.5)",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  weeksText: {
    fontSize: 7,
    color: "#9CA3AF",
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4F46E5",
    borderRadius: 2,
  },
  progressText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#FFFFFF",
    minWidth: 22,
  },
  athletesGrid: {
    gap: 12,
  },
  athleteCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  athleteAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  avatarText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  athleteInfo: {
    flex: 1,
  },
  athleteName: {
    fontSize: 11,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  athleteSport: {
    fontSize: 8,
    color: "#6B7280",
    fontWeight: "500",
  },
  athleteProgress: {
    alignItems: "flex-end",
  },
  progressPercent: {
    fontSize: 11,
    fontWeight: "700",
    color: "#10B981",
  },
  quickActions: {
    marginBottom: 20,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  actionIcon: {
    fontSize: 16,
    marginBottom: 6,
  },
  actionText: {
    fontSize: 9,
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  statusBar: {
    backgroundColor: "rgba(255,255,255,0.02)",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.03)",
  },
  statusText: {
    fontSize: 9,
    color: "#6B7280",
    fontWeight: "600",
    textAlign: "center",
    letterSpacing: 0.5,
  },
});