import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Reportes() {
  return (
    <View style={styles.container}>
      {/* Header Compacto */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Reportes</Text>
          <Text style={styles.subtitle}>Análisis y métricas de rendimiento</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Stats Cards */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Text style={styles.statValue}>4,280</Text>
              <View style={[styles.trendIndicator, styles.trendUp]}>
                <Ionicons name="trending-up" size={12} color="#059669" />
                <Text style={styles.trendText}>12%</Text>
              </View>
            </View>
            <Text style={styles.statLabel}>Volumen Total</Text>
            <Text style={styles.statSubtitle}>vs mes anterior</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Text style={styles.statValue}>6</Text>
              <View style={[styles.trendIndicator, styles.trendNeutral]}>
                <Text style={styles.trendText}>3 activos</Text>
              </View>
            </View>
            <Text style={styles.statLabel}>Mesociclos</Text>
            <Text style={styles.statSubtitle}>En progreso</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Text style={styles.statValue}>87%</Text>
              <View style={[styles.trendIndicator, styles.trendDown]}>
                <Ionicons name="trending-down" size={12} color="#DC2626" />
                <Text style={styles.trendText}>5%</Text>
              </View>
            </View>
            <Text style={styles.statLabel}>Cumplimiento</Text>
            <Text style={styles.statSubtitle}>Esta semana</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Text style={styles.statValue}>12</Text>
              <View style={[styles.trendIndicator, styles.trendUp]}>
                <Ionicons name="trending-up" size={12} color="#059669" />
                <Text style={styles.trendText}>2 nuevos</Text>
              </View>
            </View>
            <Text style={styles.statLabel}>Atletas Activos</Text>
            <Text style={styles.statSubtitle}>Total registrados</Text>
          </View>
        </View>

        {/* Sección de Exportación */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Exportar Reportes</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Ver todos</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.exportGrid}>
            {[
              { 
                title: "Carga por Fase", 
                desc: "Análisis por período", 
                icon: "bar-chart-outline", 
                color: "#3B82F6" 
              },
              { 
                title: "Resumen Individual", 
                desc: "Por atleta", 
                icon: "person-outline", 
                color: "#8B5CF6" 
              },
              { 
                title: "Evaluaciones", 
                desc: "Métricas completas", 
                icon: "stats-chart-outline", 
                color: "#10B981" 
              },
              { 
                title: "Paquete Completo", 
                desc: "Todos los datos", 
                icon: "folder-outline", 
                color: "#F59E0B" 
              }
            ].map((item, index) => (
              <TouchableOpacity key={index} style={styles.exportCard}>
                <LinearGradient
                  colors={["#1E293B", "#334155"]}
                  style={styles.exportGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <View style={[styles.exportIcon, { backgroundColor: `${item.color}20` }]}>
                    <Ionicons name={item.icon} size={20} color={item.color} />
                  </View>
                  <Text style={styles.exportTitle}>{item.title}</Text>
                  <Text style={styles.exportDesc}>{item.desc}</Text>
                  <View style={styles.exportArrow}>
                    <Ionicons name="arrow-forward" size={16} color={item.color} />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Gráfico de Distribución */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Distribución de Carga</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Detalles</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.chartCard}>
            <View style={styles.chartBars}>
              {[
                { label: "Fuerza Máxima", value: 70, color: "#3B82F6" },
                { label: "Potencia", value: 85, color: "#8B5CF6" },
                { label: "Resistencia", value: 60, color: "#10B981" },
                { label: "Técnica", value: 45, color: "#F59E0B" }
              ].map((item, index) => (
                <View key={index} style={styles.chartBar}>
                  <View style={styles.chartBarInfo}>
                    <Text style={styles.chartBarLabel}>{item.label}</Text>
                    <Text style={styles.chartBarValue}>{item.value}%</Text>
                  </View>
                  <View style={styles.progressBackground}>
                    <View 
                      style={[
                        styles.progressFill,
                        { 
                          width: `${item.value}%`,
                          backgroundColor: item.color
                        }
                      ]} 
                    />
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Notas del Entrenador */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Notas del Entrenador</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>Editar</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.notesCard}>
            <View style={styles.notesHeader}>
              <Ionicons name="document-text-outline" size={20} color="#64748B" />
              <Text style={styles.notesTitle}>Observaciones Recientes</Text>
            </View>
            <View style={styles.notesContent}>
              <Text style={styles.noteItem}>• Buen progreso en fuerza máxima</Text>
              <Text style={styles.noteItem}>• Mejorar recuperación entre sesiones</Text>
              <Text style={styles.noteItem}>• Ajustar volumen en microciclos</Text>
              <Text style={styles.noteItem}>• Evaluar técnica en ejercicios</Text>
            </View>
          </View>
        </View>

        {/* Acciones Rápidas - MÁS ARRIBA para evitar el tab */}
        <View style={styles.quickActionsSection}>
          <Text style={styles.sectionTitle}>Acciones Rápidas</Text>
          <View style={styles.actionsRow}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="refresh" size={20} color="#3B82F6" />
              <Text style={styles.actionText}>Actualizar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="mail-outline" size={20} color="#8B5CF6" />
              <Text style={styles.actionText}>Enviar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="print-outline" size={20} color="#10B981" />
              <Text style={styles.actionText}>Imprimir</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="share-outline" size={20} color="#F59E0B" />
              <Text style={styles.actionText}>Compartir</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: "#0F172A",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    fontWeight: "500",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100, // Espacio extra para evitar que el tab tape el contenido
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#1E293B",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  statHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  trendIndicator: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 2,
  },
  trendUp: {
    backgroundColor: "rgba(5, 150, 105, 0.2)",
  },
  trendDown: {
    backgroundColor: "rgba(220, 38, 38, 0.2)",
  },
  trendNeutral: {
    backgroundColor: "rgba(100, 116, 139, 0.2)",
  },
  trendText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#E2E8F0",
    marginBottom: 2,
  },
  statSubtitle: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "500",
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  quickActionsSection: {
    marginBottom: 100, // Espacio extra para que no quede tapado por el tab
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  seeAllText: {
    fontSize: 14,
    color: "#3B82F6",
    fontWeight: "600",
  },
  exportGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  exportCard: {
    width: "48%",
    marginBottom: 12,
  },
  exportGradient: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#334155",
    minHeight: 140,
  },
  exportIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  exportTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  exportDesc: {
    fontSize: 12,
    color: "#94A3B8",
    marginBottom: 12,
  },
  exportArrow: {
    position: "absolute",
    bottom: 16,
    right: 16,
  },
  chartCard: {
    backgroundColor: "#1E293B",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#334155",
  },
  chartBars: {
    gap: 16,
  },
  chartBar: {
    gap: 8,
  },
  chartBarInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chartBarLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#E2E8F0",
  },
  chartBarValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  progressBackground: {
    height: 6,
    backgroundColor: "#334155",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  notesCard: {
    backgroundColor: "#1E293B",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "#334155",
  },
  notesHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#E2E8F0",
  },
  notesContent: {
    gap: 8,
  },
  noteItem: {
    fontSize: 14,
    color: "#94A3B8",
    lineHeight: 20,
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    backgroundColor: "#1E293B",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  actionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E2E8F0",
    marginTop: 6,
  },
});