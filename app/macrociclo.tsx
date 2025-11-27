import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function Macrociclo() {
  const [expandedSections, setExpandedSections] = useState({
    info: true,
    capacidades: false,
    dinamica: false
  });

  // Estados para los datos del macrociclo
  const [macrociclo, setMacrociclo] = useState({
    nombre: "Macro I",
    deporte: "Fútbol Soccer",
    nivel: "Nivel Inicial",
    periodo: "P. PREPARATORIO 60%",
    duracionSemanas: 26,
    fechaInicio: "2024-04-01",
    fechaFin: "2024-09-30"
  });

  const [capacidades, setCapacidades] = useState([
    {
      nombre: "COORDINACIÓN GRAL.",
      ejerciciosSesion: 5,
      repeticionesEjercicio: 15,
      series: 2,
      vecesSemana: 5,
      porcentajes: [80, 100, 80, 70, 60, 40, 20, 10],
      expanded: false
    },
    {
      nombre: "RAPIDEZ",
      ejerciciosSesion: 2,
      repeticionesEjercicio: 6,
      series: 3,
      vecesSemana: 3,
      porcentajes: [60, 80, 100, 80, 60, 40, 20, 10],
      expanded: false
    },
    {
      nombre: "TECNICA GRAL.",
      ejerciciosSesion: 13,
      repeticionesEjercicio: 7,
      series: 3,
      vecesSemana: 5,
      porcentajes: [60, 80, 90, 100, 90, 70, 60, 40],
      expanded: false
    },
    {
      nombre: "VELOCIDAD DE TRAS.",
      ejerciciosSesion: 5,
      repeticionesEjercicio: 11,
      series: 4,
      vecesSemana: 3,
      porcentajes: [40, 60, 70, 80, 100, 80, 60, 40],
      expanded: false
    },
    {
      nombre: "TECNICO/TACTICO",
      ejerciciosSesion: 6,
      repeticionesEjercicio: 12,
      series: 3,
      vecesSemana: 5,
      porcentajes: [20, 40, 60, 80, 90, 90, 100, 90],
      expanded: false
    }
  ]);

  const [dinamicaCargas, setDinamicaCargas] = useState([
    { mesociclos: "1-3", ratio: "01:01:00" },
    { mesociclos: "4-6", ratio: "02:01:00" },
    { mesociclos: "7-10", ratio: "03:01:00" },
    { mesociclos: "11-13", ratio: "03:01:00" },
    { mesociclos: "14-16", ratio: "03:01:00" },
    { mesociclos: "17-19", ratio: "02:01:00" },
    { mesociclos: "20", ratio: "02:01:00" },
    { mesociclos: "21-23", ratio: "02:01:00" },
    { mesociclos: "24-26", ratio: "03:01:00" }
  ]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleCapacidad = (index) => {
    const updated = [...capacidades];
    updated[index].expanded = !updated[index].expanded;
    setCapacidades(updated);
  };

  // Funciones para actualizar datos
  const updateCapacidad = (index, field, value) => {
    const updated = [...capacidades];
    updated[index][field] = value;
    setCapacidades(updated);
  };

  const updatePorcentaje = (capIndex, mesoIndex, value) => {
    const updated = [...capacidades];
    updated[capIndex].porcentajes[mesoIndex] = parseInt(value) || 0;
    setCapacidades(updated);
  };

  const calcularVolumenSemana = (capacidad) => {
    return capacidad.ejerciciosSesion * capacidad.repeticionesEjercicio * capacidad.series * capacidad.vecesSemana;
  };

  const calcularVolumenTotal = (capacidad) => {
    return calcularVolumenSemana(capacidad) * macrociclo.duracionSemanas;
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header Compacto */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Macrociclo</Text>
            <Text style={styles.subtitle}>Estructura completa de entrenamiento</Text>
          </View>
        </View>

        {/* Información General - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('info')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="information-circle-outline" size={20} color="#3B82F6" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Información General</Text>
                <Text style={styles.cardSubtitle}>Datos básicos del macrociclo</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.info ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.info && (
            <View style={styles.cardContent}>
              <View style={styles.inputGrid}>
                <View style={styles.inputRow}>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Nombre</Text>
                    <TextInput
                      style={styles.textInput}
                      value={macrociclo.nombre}
                      onChangeText={(text) => setMacrociclo({...macrociclo, nombre: text})}
                      placeholder="Ej: Macro I"
                    />
                  </View>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Deporte</Text>
                    <TextInput
                      style={styles.textInput}
                      value={macrociclo.deporte}
                      onChangeText={(text) => setMacrociclo({...macrociclo, deporte: text})}
                      placeholder="Ej: Fútbol Soccer"
                    />
                  </View>
                </View>

                <View style={styles.inputRow}>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Nivel</Text>
                    <TextInput
                      style={styles.textInput}
                      value={macrociclo.nivel}
                      onChangeText={(text) => setMacrociclo({...macrociclo, nivel: text})}
                      placeholder="Ej: Nivel Inicial"
                    />
                  </View>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Semanas</Text>
                    <TextInput
                      style={styles.textInput}
                      value={macrociclo.duracionSemanas.toString()}
                      onChangeText={(text) => setMacrociclo({...macrociclo, duracionSemanas: parseInt(text) || 0})}
                      keyboardType="numeric"
                      placeholder="26"
                    />
                  </View>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Configuración de Capacidades - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('capacidades')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="barbell-outline" size={20} color="#10B981" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Capacidades de Entrenamiento</Text>
                <Text style={styles.cardSubtitle}>Configura ejercicios y volúmenes</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.capacidades ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.capacidades && (
            <View style={styles.cardContent}>
              {capacidades.map((capacidad, capIndex) => (
                <View key={capIndex} style={styles.capacidadCard}>
                  <TouchableOpacity 
                    style={styles.capacidadHeader}
                    onPress={() => toggleCapacidad(capIndex)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.capacidadHeaderContent}>
                      <Text style={styles.capacidadName}>{capacidad.nombre}</Text>
                      <View style={styles.volumenBadges}>
                        <View style={styles.volumenBadge}>
                          <Text style={styles.volumenBadgeText}>
                            {calcularVolumenSemana(capacidad).toLocaleString()}
                          </Text>
                        </View>
                        <View style={[styles.volumenBadge, styles.totalBadge]}>
                          <Text style={styles.volumenBadgeText}>
                            {calcularVolumenTotal(capacidad).toLocaleString()}
                          </Text>
                        </View>
                      </View>
                    </View>
                    <Ionicons 
                      name={capacidad.expanded ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#64748B" 
                    />
                  </TouchableOpacity>

                  {capacidad.expanded && (
                    <View style={styles.capacidadContent}>
                      <View style={styles.inputRow}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Ejerc/Sesión</Text>
                          <TextInput
                            style={styles.textInput}
                            value={capacidad.ejerciciosSesion.toString()}
                            onChangeText={(text) => updateCapacidad(capIndex, 'ejerciciosSesion', parseInt(text) || 0)}
                            keyboardType="numeric"
                          />
                        </View>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Rep/Ejerc</Text>
                          <TextInput
                            style={styles.textInput}
                            value={capacidad.repeticionesEjercicio.toString()}
                            onChangeText={(text) => updateCapacidad(capIndex, 'repeticionesEjercicio', parseInt(text) || 0)}
                            keyboardType="numeric"
                          />
                        </View>
                      </View>

                      <View style={styles.inputRow}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Series</Text>
                          <TextInput
                            style={styles.textInput}
                            value={capacidad.series.toString()}
                            onChangeText={(text) => updateCapacidad(capIndex, 'series', parseInt(text) || 0)}
                            keyboardType="numeric"
                          />
                        </View>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Vez/Sem</Text>
                          <TextInput
                            style={styles.textInput}
                            value={capacidad.vecesSemana.toString()}
                            onChangeText={(text) => updateCapacidad(capIndex, 'vecesSemana', parseInt(text) || 0)}
                            keyboardType="numeric"
                          />
                        </View>
                      </View>

                      <Text style={styles.porcentajesTitle}>Distribución por Mesociclo (%)</Text>
                      <View style={styles.porcentajesGrid}>
                        {capacidad.porcentajes.map((porcentaje, mesoIndex) => (
                          <View key={mesoIndex} style={styles.porcentajeInput}>
                            <Text style={styles.porcentajeLabel}>M{mesoIndex + 1}</Text>
                            <TextInput
                              style={styles.porcentajeInputField}
                              value={porcentaje.toString()}
                              onChangeText={(text) => updatePorcentaje(capIndex, mesoIndex, text)}
                              keyboardType="numeric"
                              maxLength={3}
                            />
                          </View>
                        ))}
                      </View>
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Dinámica de Cargas - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('dinamica')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="trending-up-outline" size={20} color="#F59E0B" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Dinámica de Cargas</Text>
                <Text style={styles.cardSubtitle}>Ratios de carga por período</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.dinamica ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.dinamica && (
            <View style={styles.cardContent}>
              {dinamicaCargas.map((carga, index) => (
                <View key={index} style={styles.cargaRow}>
                  <View style={styles.cargaInputGroup}>
                    <Text style={styles.inputLabel}>Mesociclos</Text>
                    <TextInput
                      style={styles.textInput}
                      value={carga.mesociclos}
                      onChangeText={(text) => {
                        const updated = [...dinamicaCargas];
                        updated[index].mesociclos = text;
                        setDinamicaCargas(updated);
                      }}
                      placeholder="Ej: 1-3"
                    />
                  </View>
                  <View style={styles.cargaInputGroup}>
                    <Text style={styles.inputLabel}>Ratio Carga</Text>
                    <TextInput
                      style={styles.textInput}
                      value={carga.ratio}
                      onChangeText={(text) => {
                        const updated = [...dinamicaCargas];
                        updated[index].ratio = text;
                        setDinamicaCargas(updated);
                      }}
                      placeholder="Ej: 01:01:00"
                    />
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Resumen y Acciones */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="analytics-outline" size={20} color="#8B5CF6" />
            <View style={styles.cardTitleContainer}>
              <Text style={styles.cardTitle}>Resumen del Macrociclo</Text>
              <Text style={styles.cardSubtitle}>Vista previa de la configuración</Text>
            </View>
          </View>

          <View style={styles.resumenContent}>
            <View style={styles.resumenStats}>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>{macrociclo.duracionSemanas}</Text>
                <Text style={styles.resumenStatLabel}>Semanas</Text>
              </View>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>{capacidades.length}</Text>
                <Text style={styles.resumenStatLabel}>Capacidades</Text>
              </View>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>
                  {capacidades.reduce((total, cap) => total + calcularVolumenTotal(cap), 0).toLocaleString()}
                </Text>
                <Text style={styles.resumenStatLabel}>Volumen Total</Text>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={[styles.actionButton, styles.saveButton]}>
                <Ionicons name="save-outline" size={18} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Guardar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.calculateButton]}>
                <Ionicons name="calculator-outline" size={18} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Calcular</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
  scrollContent: {
    paddingBottom: 100,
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
    gap: 12,
  },
  inputGrid: {
    gap: 12,
  },
  inputRow: {
    flexDirection: "row",
    gap: 12,
  },
  inputGroup: {
    flex: 1,
    gap: 6,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E2E8F0",
    marginBottom: 4,
  },
  textInput: {
    backgroundColor: "#334155",
    borderRadius: 8,
    padding: 12,
    color: "#FFFFFF",
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#475569",
  },
  capacidadCard: {
    backgroundColor: "#334155",
    borderRadius: 8,
    overflow: "hidden",
  },
  capacidadHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
  },
  capacidadHeaderContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
    marginRight: 12,
  },
  capacidadName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    flex: 1,
  },
  volumenBadges: {
    flexDirection: "row",
    gap: 6,
  },
  volumenBadge: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  totalBadge: {
    backgroundColor: "#10B981",
  },
  volumenBadgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  capacidadContent: {
    padding: 12,
    paddingTop: 0,
    gap: 12,
  },
  porcentajesTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#E2E8F0",
    marginBottom: 8,
  },
  porcentajesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  porcentajeInput: {
    width: '23%',
    alignItems: 'center',
  },
  porcentajeLabel: {
    fontSize: 10,
    color: "#64748B",
    marginBottom: 4,
  },
  porcentajeInputField: {
    backgroundColor: "#475569",
    borderRadius: 6,
    padding: 6,
    color: "#FFFFFF",
    fontSize: 12,
    borderWidth: 1,
    borderColor: "#64748B",
    width: '100%',
    textAlign: 'center',
  },
  cargaRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  cargaInputGroup: {
    flex: 1,
    gap: 6,
  },
  resumenContent: {
    padding: 16,
    gap: 20,
  },
  resumenStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  resumenStat: {
    alignItems: "center",
    flex: 1,
  },
  resumenStatValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  resumenStatLabel: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "500",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 8,
    padding: 14,
  },
  saveButton: {
    backgroundColor: "#10B981",
  },
  calculateButton: {
    backgroundColor: "#3B82F6",
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});