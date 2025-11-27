import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Evaluaciones() {
  const [expandedSections, setExpandedSections] = useState({
    resumen: true,
    evaluaciones: false,
    metricas: false,
    observaciones: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <View style={styles.container}>
      {/* Header Compacto */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Evaluaciones</Text>
          <Text style={styles.subtitle}>Seguimiento del progreso atlético</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* KPIs Principales - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('resumen')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="stats-chart-outline" size={20} color="#3B82F6" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Resumen General</Text>
                <Text style={styles.cardSubtitle}>Métricas clave del rendimiento</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.resumen ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.resumen && (
            <View style={styles.cardContent}>
              <View style={styles.kpiGrid}>
                <View style={styles.kpiItem}>
                  <LinearGradient 
                    colors={["#1E293B", "#334155"]} 
                    style={styles.kpiGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.kpiValue}>12</Text>
                    <Text style={styles.kpiLabel}>Evaluaciones</Text>
                    <View style={styles.trendBadge}>
                      <Ionicons name="trending-up" size={12} color="#10B981" />
                      <Text style={styles.trendText}>+2 este mes</Text>
                    </View>
                  </LinearGradient>
                </View>

                <View style={styles.kpiItem}>
                  <LinearGradient 
                    colors={["#1E293B", "#334155"]} 
                    style={styles.kpiGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.kpiValue}>84%</Text>
                    <Text style={styles.kpiLabel}>Promedio General</Text>
                    <View style={styles.trendBadge}>
                      <Ionicons name="trending-up" size={12} color="#10B981" />
                      <Text style={styles.trendText}>+3% vs anterior</Text>
                    </View>
                  </LinearGradient>
                </View>

                <View style={styles.kpiItem}>
                  <LinearGradient 
                    colors={["#1E293B", "#334155"]} 
                    style={styles.kpiGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Text style={styles.kpiValue}>8/12</Text>
                    <Text style={styles.kpiLabel}>Completadas</Text>
                    <View style={[styles.trendBadge, styles.pendingBadge]}>
                      <Text style={styles.trendText}>4 pendientes</Text>
                    </View>
                  </LinearGradient>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Tabla de Evaluaciones - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('evaluaciones')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="list-outline" size={20} color="#10B981" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Resultados por Atleta</Text>
                <Text style={styles.cardSubtitle}>Evaluaciones recientes</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.evaluaciones ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.evaluaciones && (
            <View style={styles.cardContent}>
              {/* Filtros Rápidos */}
              <View style={styles.filterContainer}>
                <View style={styles.filterRow}>
                  {["Todos", "Esta Semana", "Pendientes", "Completadas"].map((filter, index) => (
                    <TouchableOpacity 
                      key={index} 
                      style={[
                        styles.filterButton,
                        index === 0 && styles.filterButtonActive
                      ]}
                    >
                      <Text style={[
                        styles.filterText,
                        index === 0 && styles.filterTextActive
                      ]}>
                        {filter}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              {/* Tabla */}
              <View style={styles.table}>
                {/* Header */}
                <View style={styles.tableHeader}>
                  <Text style={[styles.tableHeaderCell, { flex: 2 }]}>Atleta</Text>
                  <Text style={styles.tableHeaderCell}>Sem</Text>
                  <Text style={styles.tableHeaderCell}>Resultado</Text>
                  <Text style={styles.tableHeaderCell}>Estado</Text>
                </View>

                {/* Filas */}
                {[
                  { nombre: "Carlos Rodríguez", semana: "01", resultado: 85, objetivo: 92, estado: "completado" },
                  { nombre: "Luis García", semana: "02", resultado: 78, objetivo: 85, estado: "completado" },
                  { nombre: "Diego Martínez", semana: "03", resultado: 92, objetivo: 88, estado: "completado" },
                  { nombre: "Ana López", semana: "04", resultado: 0, objetivo: 90, estado: "pendiente" },
                  { nombre: "Miguel Torres", semana: "01", resultado: 88, objetivo: 85, estado: "completado" },
                  { nombre: "Sofia Reyes", semana: "02", resultado: 0, objetivo: 87, estado: "pendiente" },
                ].map((atleta, index) => (
                  <TouchableOpacity key={index} style={styles.tableRow}>
                    <Text style={[styles.tableCell, { flex: 2 }]} numberOfLines={1}>
                      {atleta.nombre}
                    </Text>
                    <Text style={styles.tableCell}>{atleta.semana}</Text>
                    <View style={styles.resultContainer}>
                      <Text style={[
                        styles.resultText,
                        atleta.resultado === 0 && styles.pendingText
                      ]}>
                        {atleta.resultado === 0 ? "-" : atleta.resultado}
                      </Text>
                      <Text style={styles.objetivoText}>/{atleta.objetivo}</Text>
                    </View>
                    <View style={[
                      styles.statusBadge,
                      atleta.estado === "completado" ? styles.statusCompleted : styles.statusPending
                    ]}>
                      <Ionicons 
                        name={atleta.estado === "completado" ? "checkmark" : "time"} 
                        size={12} 
                        color="#FFFFFF" 
                      />
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Métricas de Progreso - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('metricas')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="analytics-outline" size={20} color="#F59E0B" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Métricas por Capacidad</Text>
                <Text style={styles.cardSubtitle}>Progreso detallado</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.metricas ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.metricas && (
            <View style={styles.cardContent}>
              <View style={styles.metricsGrid}>
                {[
                  { label: "Fuerza Máxima", value: 76, color: "#EF4444" },
                  { label: "Potencia", value: 82, color: "#F59E0B" },
                  { label: "Resistencia", value: 68, color: "#10B981" },
                  { label: "Técnica", value: 91, color: "#3B82F6" },
                ].map((metric, index) => (
                  <View key={index} style={styles.metricCard}>
                    <View style={styles.metricHeader}>
                      <Text style={styles.metricValue}>{metric.value}%</Text>
                      <View style={[styles.metricDot, { backgroundColor: metric.color }]} />
                    </View>
                    <Text style={styles.metricLabel}>{metric.label}</Text>
                    <View style={styles.progressBar}>
                      <View 
                        style={[
                          styles.progressFill,
                          { width: `${metric.value}%`, backgroundColor: metric.color }
                        ]} 
                      />
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        {/* Notas del Entrenador - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('observaciones')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="document-text-outline" size={20} color="#8B5CF6" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Observaciones</Text>
                <Text style={styles.cardSubtitle}>Notas del entrenador</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.observaciones ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.observaciones && (
            <View style={styles.cardContent}>
              <View style={styles.notesCard}>
                <View style={styles.notesList}>
                  <Text style={styles.noteItem}>• Carlos: Excelente progreso en sentadilla, mantener técnica</Text>
                  <Text style={styles.noteItem}>• Luis: Mejorar recuperación entre series</Text>
                  <Text style={styles.noteItem}>• Diego: Sobrepasó expectativas en potencia</Text>
                  <Text style={styles.noteItem}>• Ana: Pendiente evaluación de resistencia</Text>
                  <Text style={styles.noteItem}>• Grupo: Buen trabajo en conjunto, focus en técnica</Text>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Acciones Rápidas */}
        <View style={styles.quickActions}>
          <Text style={styles.actionsTitle}>Acciones Rápidas</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="add-circle-outline" size={20} color="#3B82F6" />
              <Text style={styles.actionText}>Nueva</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="download-outline" size={20} color="#10B981" />
              <Text style={styles.actionText}>Exportar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="bar-chart-outline" size={20} color="#F59E0B" />
              <Text style={styles.actionText}>Gráficos</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="notifications-outline" size={20} color="#EF4444" />
              <Text style={styles.actionText}>Recordatorios</Text>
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
    paddingBottom: 16,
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
    paddingBottom: 100,
  },
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 12,
    marginHorizontal: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  cardHeaderContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  cardTitleContainer: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "500",
  },
  cardContent: {
    padding: 16,
    paddingTop: 0,
    gap: 16,
  },
  kpiGrid: {
    flexDirection: "row",
    gap: 12,
  },
  kpiItem: {
    flex: 1,
  },
  kpiGradient: {
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  kpiValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  kpiLabel: {
    fontSize: 12,
    color: "#94A3B8",
    fontWeight: "500",
    marginBottom: 8,
    textAlign: "center",
  },
  trendBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(16, 185, 129, 0.2)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  pendingBadge: {
    backgroundColor: "rgba(100, 116, 139, 0.2)",
  },
  trendText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "600",
  },
  filterContainer: {
    marginBottom: 8,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#334155",
  },
  filterButtonActive: {
    backgroundColor: "#3B82F6",
  },
  filterText: {
    fontSize: 12,
    color: "#94A3B8",
    fontWeight: "500",
  },
  filterTextActive: {
    color: "#FFFFFF",
  },
  table: {
    backgroundColor: "#334155",
    borderRadius: 8,
    overflow: "hidden",
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#475569",
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  tableHeaderCell: {
    flex: 1,
    fontSize: 12,
    fontWeight: "600",
    color: "#E2E8F0",
    textAlign: "center",
  },
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#475569",
  },
  tableCell: {
    flex: 1,
    fontSize: 12,
    color: "#E2E8F0",
    textAlign: "center",
  },
  resultContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  resultText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#10B981",
  },
  pendingText: {
    color: "#94A3B8",
  },
  objetivoText: {
    fontSize: 10,
    color: "#64748B",
  },
  statusBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  statusCompleted: {
    backgroundColor: "#10B981",
  },
  statusPending: {
    backgroundColor: "#F59E0B",
  },
  metricsGrid: {
    gap: 12,
  },
  metricCard: {
    backgroundColor: "#334155",
    borderRadius: 8,
    padding: 16,
  },
  metricHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  metricDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: "#94A3B8",
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: "#475569",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  notesCard: {
    backgroundColor: "#334155",
    borderRadius: 8,
    padding: 16,
  },
  notesList: {
    gap: 6,
  },
  noteItem: {
    fontSize: 13,
    color: "#E2E8F0",
    lineHeight: 18,
  },
  quickActions: {
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  actionsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  actionsGrid: {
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
    color: "#E2E8F0",
    fontWeight: "600",
    marginTop: 6,
  },
});