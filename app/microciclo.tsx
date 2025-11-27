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

export default function Microciclo() {
  const [expandedSections, setExpandedSections] = useState({
    info: true,
    sesiones: false
  });

  const [expandedSesiones, setExpandedSesiones] = useState([false, false, false, false, false]);

  const [microciclo, setMicrociclo] = useState({
    numero: 1,
    mesociclo: 1,
    semana: 1,
    fechaInicio: "2024-04-01",
    fechaFin: "2024-04-07",
    objetivo: "Adaptación y base aeróbica inicial",
    volumenTotal: 12500,
    intensidadPromedio: "Media"
  });

  const [sesiones, setSesiones] = useState([
    {
      dia: "Lunes",
      fecha: "2024-04-01",
      enfoque: "Coordinación y técnica básica",
      volumen: 2500,
      intensidad: "Media",
      ejercicios: [
        { nombre: "Escalera coordinativa", series: 3, repeticiones: 10, descanso: "60s" },
        { nombre: "Conducción básica", series: 4, repeticiones: 8, descanso: "45s" },
        { nombre: "Pases cortos", series: 5, repeticiones: 12, descanso: "30s" }
      ],
      expanded: false
    },
    {
      dia: "Martes",
      fecha: "2024-04-02", 
      enfoque: "Rapidez y velocidad",
      volumen: 3000,
      intensidad: "Alta",
      ejercicios: [
        { nombre: "Aceleraciones 10m", series: 6, repeticiones: 4, descanso: "90s" },
        { nombre: "Sprints 20m", series: 5, repeticiones: 3, descanso: "120s" }
      ],
      expanded: false
    },
    {
      dia: "Miércoles",
      fecha: "2024-04-03",
      enfoque: "Recuperación activa",
      volumen: 1500,
      intensidad: "Baja", 
      ejercicios: [
        { nombre: "Trote suave", series: 1, repeticiones: 20, descanso: "0s" },
        { nombre: "Estiramientos", series: 3, repeticiones: 8, descanso: "30s" }
      ],
      expanded: false
    },
    {
      dia: "Jueves",
      fecha: "2024-04-04",
      enfoque: "Técnico-táctico",
      volumen: 2800,
      intensidad: "Media-Alta",
      ejercicios: [
        { nombre: "Rondos 4v2", series: 4, repeticiones: 5, descanso: "90s" },
        { nombre: "Juego de posición", series: 3, repeticiones: 10, descanso: "120s" }
      ],
      expanded: false
    },
    {
      dia: "Viernes", 
      fecha: "2024-04-05",
      enfoque: "Velocidad de traslación",
      volumen: 2700,
      intensidad: "Alta",
      ejercicios: [
        { nombre: "Fondo de velocidad", series: 4, repeticiones: 6, descanso: "180s" },
        { nombre: "Cambios de dirección", series: 5, repeticiones: 8, descanso: "60s" }
      ],
      expanded: false
    }
  ]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleSesion = (index) => {
    const updated = [...expandedSesiones];
    updated[index] = !updated[index];
    setExpandedSesiones(updated);
  };

  const updateSesion = (sesionIndex, field, value) => {
    const updated = [...sesiones];
    updated[sesionIndex][field] = value;
    setSesiones(updated);
  };

  const updateEjercicio = (sesionIndex, ejIndex, field, value) => {
    const updated = [...sesiones];
    updated[sesionIndex].ejercicios[ejIndex][field] = value;
    setSesiones(updated);
  };

  const addEjercicio = (sesionIndex) => {
    const updated = [...sesiones];
    updated[sesionIndex].ejercicios.push({
      nombre: "Nuevo ejercicio",
      series: 3,
      repeticiones: 10,
      descanso: "60s"
    });
    setSesiones(updated);
  };

  const calcularVolumenTotal = () => {
    return sesiones.reduce((total, sesion) => total + (sesion.volumen || 0), 0);
  };

  const getIntensidadColor = (intensidad) => {
    switch(intensidad) {
      case 'Alta': return '#EF4444';
      case 'Media-Alta': return '#F59E0B';
      case 'Media': return '#10B981';
      case 'Baja': return '#3B82F6';
      default: return '#64748B';
    }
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
            <Text style={styles.title}>Microciclo</Text>
            <Text style={styles.subtitle}>Programación semanal detallada</Text>
          </View>
        </View>

        {/* Información del Microciclo - Expandible */}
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
                <Text style={styles.cardSubtitle}>Datos de la semana de entrenamiento</Text>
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
                    <Text style={styles.inputLabel}>Microciclo</Text>
                    <TextInput
                      style={styles.textInput}
                      value={microciclo.numero.toString()}
                      onChangeText={(text) => setMicrociclo({...microciclo, numero: parseInt(text) || 1})}
                      keyboardType="numeric"
                    />
                  </View>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Mesociclo</Text>
                    <TextInput
                      style={styles.textInput}
                      value={microciclo.mesociclo.toString()}
                      onChangeText={(text) => setMicrociclo({...microciclo, mesociclo: parseInt(text) || 1})}
                      keyboardType="numeric"
                    />
                  </View>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Semana</Text>
                    <TextInput
                      style={styles.textInput}
                      value={microciclo.semana.toString()}
                      onChangeText={(text) => setMicrociclo({...microciclo, semana: parseInt(text) || 1})}
                      keyboardType="numeric"
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Objetivo del Microciclo</Text>
                  <TextInput
                    style={[styles.textInput, styles.textArea]}
                    value={microciclo.objetivo}
                    onChangeText={(text) => setMicrociclo({...microciclo, objetivo: text})}
                    multiline
                    textAlignVertical="top"
                    placeholder="Describa el objetivo principal..."
                  />
                </View>

                <View style={styles.inputRow}>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Volumen Total</Text>
                    <TextInput
                      style={styles.textInput}
                      value={microciclo.volumenTotal.toString()}
                      onChangeText={(text) => setMicrociclo({...microciclo, volumenTotal: parseInt(text) || 0})}
                      keyboardType="numeric"
                    />
                  </View>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Intensidad Prom.</Text>
                    <TextInput
                      style={styles.textInput}
                      value={microciclo.intensidadPromedio}
                      onChangeText={(text) => setMicrociclo({...microciclo, intensidadPromedio: text})}
                    />
                  </View>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Sesiones Diarias - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('sesiones')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="calendar-outline" size={20} color="#10B981" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Sesiones de Entrenamiento</Text>
                <Text style={styles.cardSubtitle}>Planificación diaria detallada</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.sesiones ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.sesiones && (
            <View style={styles.cardContent}>
              {sesiones.map((sesion, sesionIndex) => (
                <View key={sesionIndex} style={styles.sesionCard}>
                  <TouchableOpacity 
                    style={styles.sesionHeader}
                    onPress={() => toggleSesion(sesionIndex)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.sesionHeaderContent}>
                      <View>
                        <Text style={styles.sesionDia}>{sesion.dia}</Text>
                        <Text style={styles.sesionFecha}>{sesion.fecha}</Text>
                      </View>
                      <View style={styles.sesionStats}>
                        <View style={[styles.intensidadBadge, { backgroundColor: getIntensidadColor(sesion.intensidad) }]}>
                          <Text style={styles.intensidadText}>{sesion.intensidad}</Text>
                        </View>
                        <Text style={styles.sesionVolumen}>{sesion.volumen.toLocaleString()}</Text>
                      </View>
                    </View>
                    <Ionicons 
                      name={expandedSesiones[sesionIndex] ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#64748B" 
                    />
                  </TouchableOpacity>

                  {expandedSesiones[sesionIndex] && (
                    <View style={styles.sesionContent}>
                      <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Enfoque del Día</Text>
                        <TextInput
                          style={styles.textInput}
                          value={sesion.enfoque}
                          onChangeText={(text) => updateSesion(sesionIndex, 'enfoque', text)}
                          placeholder="Enfoque principal del día..."
                        />
                      </View>

                      <View style={styles.inputRow}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Volumen</Text>
                          <TextInput
                            style={styles.textInput}
                            value={sesion.volumen.toString()}
                            onChangeText={(text) => updateSesion(sesionIndex, 'volumen', parseInt(text) || 0)}
                            keyboardType="numeric"
                          />
                        </View>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Intensidad</Text>
                          <TextInput
                            style={styles.textInput}
                            value={sesion.intensidad}
                            onChangeText={(text) => updateSesion(sesionIndex, 'intensidad', text)}
                          />
                        </View>
                      </View>

                      <Text style={styles.ejerciciosTitle}>Ejercicios</Text>
                      {sesion.ejercicios.map((ejercicio, ejIndex) => (
                        <View key={ejIndex} style={styles.ejercicioCard}>
                          <View style={styles.ejercicioInputs}>
                            <View style={styles.inputGroup}>
                              <Text style={styles.inputLabel}>Nombre</Text>
                              <TextInput
                                style={styles.textInput}
                                value={ejercicio.nombre}
                                onChangeText={(text) => updateEjercicio(sesionIndex, ejIndex, 'nombre', text)}
                                placeholder="Nombre del ejercicio"
                              />
                            </View>
                            <View style={styles.inputRow}>
                              <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>Series</Text>
                                <TextInput
                                  style={styles.textInput}
                                  value={ejercicio.series.toString()}
                                  onChangeText={(text) => updateEjercicio(sesionIndex, ejIndex, 'series', parseInt(text) || 0)}
                                  keyboardType="numeric"
                                  placeholder="3"
                                />
                              </View>
                              <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>Repeticiones</Text>
                                <TextInput
                                  style={styles.textInput}
                                  value={ejercicio.repeticiones.toString()}
                                  onChangeText={(text) => updateEjercicio(sesionIndex, ejIndex, 'repeticiones', parseInt(text) || 0)}
                                  keyboardType="numeric"
                                  placeholder="10"
                                />
                              </View>
                              <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>Descanso</Text>
                                <TextInput
                                  style={styles.textInput}
                                  value={ejercicio.descanso}
                                  onChangeText={(text) => updateEjercicio(sesionIndex, ejIndex, 'descanso', text)}
                                  placeholder="60s"
                                />
                              </View>
                            </View>
                          </View>
                        </View>
                      ))}

                      <TouchableOpacity 
                        style={styles.addButton}
                        onPress={() => addEjercicio(sesionIndex)}
                      >
                        <Ionicons name="add-circle-outline" size={16} color="#3B82F6" />
                        <Text style={styles.addButtonText}>Agregar Ejercicio</Text>
                      </TouchableOpacity>
                    </View>
                  )}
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
              <Text style={styles.cardTitle}>Resumen del Microciclo</Text>
              <Text style={styles.cardSubtitle}>Balance semanal de cargas</Text>
            </View>
          </View>

          <View style={styles.resumenContent}>
            <View style={styles.resumenStats}>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>{calcularVolumenTotal().toLocaleString()}</Text>
                <Text style={styles.resumenStatLabel}>Volumen Total</Text>
              </View>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>{sesiones.length}</Text>
                <Text style={styles.resumenStatLabel}>Sesiones</Text>
              </View>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>5</Text>
                <Text style={styles.resumenStatLabel}>Días Activos</Text>
              </View>
            </View>

            <View style={styles.diasGrid}>
              {sesiones.map((sesion, index) => (
                <View key={index} style={styles.diaItem}>
                  <Text style={styles.diaNombre}>{sesion.dia.substring(0, 3)}</Text>
                  <View style={styles.diaBarraContainer}>
                    <View 
                      style={[
                        styles.diaBarra,
                        { 
                          height: `${(sesion.volumen / 3000) * 60}%`,
                          backgroundColor: getIntensidadColor(sesion.intensidad)
                        }
                      ]}
                    />
                  </View>
                  <Text style={styles.diaVolumen}>{(sesion.volumen / 1000).toFixed(1)}k</Text>
                </View>
              ))}
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={[styles.actionButton, styles.saveButton]}>
                <Ionicons name="save-outline" size={18} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Guardar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.exportButton]}>
                <Ionicons name="document-outline" size={18} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Exportar</Text>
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
  textArea: {
    height: 80,
    textAlignVertical: "top",
  },
  sesionCard: {
    backgroundColor: "#334155",
    borderRadius: 8,
    overflow: "hidden",
  },
  sesionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
  },
  sesionHeaderContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flex: 1,
    marginRight: 12,
  },
  sesionDia: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  sesionFecha: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },
  sesionStats: {
    alignItems: 'flex-end',
    gap: 4,
  },
  intensidadBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  intensidadText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  sesionVolumen: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  sesionContent: {
    padding: 12,
    paddingTop: 0,
    gap: 12,
  },
  ejerciciosTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#E2E8F0",
    marginTop: 8,
    marginBottom: 4,
  },
  ejercicioCard: {
    backgroundColor: "#475569",
    borderRadius: 6,
    padding: 12,
    marginBottom: 8,
  },
  ejercicioInputs: {
    gap: 8,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(59, 130, 246, 0.1)",
    borderRadius: 6,
    padding: 12,
    borderWidth: 1,
    borderColor: "rgba(59, 130, 246, 0.3)",
  },
  addButtonText: {
    fontSize: 12,
    color: "#3B82F6",
    fontWeight: "600",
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
  diasGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'flex-end',
    height: 100,
  },
  diaItem: {
    alignItems: 'center',
    flex: 1,
  },
  diaNombre: {
    fontSize: 10,
    color: "#64748B",
    marginBottom: 8,
    fontWeight: "600",
  },
  diaBarraContainer: {
    height: 60,
    justifyContent: 'flex-end',
    width: 20,
    backgroundColor: "#334155",
    borderRadius: 4,
    overflow: 'hidden',
  },
  diaBarra: {
    width: '100%',
    borderRadius: 4,
  },
  diaVolumen: {
    fontSize: 10,
    color: "#FFFFFF",
    marginTop: 4,
    fontWeight: "600",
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
  exportButton: {
    backgroundColor: "#3B82F6",
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});