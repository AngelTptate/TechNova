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

export default function Mesociclo() {
  const [expandedSections, setExpandedSections] = useState({
    info: true,
    semanas: false,
    capacidades: false
  });

  const [mesociclo, setMesociclo] = useState({
    numero: 1,
    etapa: "E. GENERAL",
    semanas: 4,
    fechaInicio: "2024-04-01",
    fechaFin: "2024-04-28",
    objetivo: "Desarrollo de base aeróbica y coordinación general"
  });

  const [semanas, setSemanas] = useState([
    {
      numero: 1,
      volumenTotal: 12500,
      intensidad: "Media",
      enfoque: "Adaptación",
      dinamicaCarga: "01:01:00",
      expanded: false
    },
    {
      numero: 2,
      volumenTotal: 13500,
      intensidad: "Media-Alta",
      enfoque: "Progresión",
      dinamicaCarga: "01:01:00",
      expanded: false
    },
    {
      numero: 3,
      volumenTotal: 14500,
      intensidad: "Alta",
      enfoque: "Carga Máxima",
      dinamicaCarga: "02:01:00",
      expanded: false
    },
    {
      numero: 4,
      volumenTotal: 10000,
      intensidad: "Baja",
      enfoque: "Recuperación",
      dinamicaCarga: "01:01:00",
      expanded: false
    }
  ]);

  const [distribucionCapacidades, setDistribucionCapacidades] = useState([
    {
      capacidad: "COORDINACIÓN GRAL.",
      porcentaje: 30,
      volumenSemanal: 3750,
      ejercicios: ["Escalera de coordinación", "Saltos multidireccionales", "Giros y cambios de dirección"],
      expanded: false
    },
    {
      capacidad: "RAPIDEZ",
      porcentaje: 15,
      volumenSemanal: 1875,
      ejercicios: ["Aceleraciones 10m", "Reacciones a estímulos", "Cambios de ritmo"],
      expanded: false
    },
    {
      capacidad: "TECNICA GRAL.",
      porcentaje: 25,
      volumenSemanal: 3125,
      ejercicios: ["Conducción básica", "Pases cortos", "Control orientado"],
      expanded: false
    },
    {
      capacidad: "VELOCIDAD DE TRAS.",
      porcentaje: 20,
      volumenSemanal: 2500,
      ejercicios: ["Sprints 20m", "Fondo de velocidad", "Carrera continua"],
      expanded: false
    },
    {
      capacidad: "TECNICO/TACTICO",
      porcentaje: 10,
      volumenSemanal: 1250,
      ejercicios: ["Rondos básicos", "Juego de posición", "Transiciones"],
      expanded: false
    }
  ]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleSemana = (index) => {
    const updated = [...semanas];
    updated[index].expanded = !updated[index].expanded;
    setSemanas(updated);
  };

  const toggleCapacidad = (index) => {
    const updated = [...distribucionCapacidades];
    updated[index].expanded = !updated[index].expanded;
    setDistribucionCapacidades(updated);
  };

  const updateSemanas = (index, field, value) => {
    const updated = [...semanas];
    updated[index][field] = value;
    setSemanas(updated);
  };

  const updateDistribucion = (index, field, value) => {
    const updated = [...distribucionCapacidades];
    updated[index][field] = value;
    setDistribucionCapacidades(updated);
  };

  const calcularVolumenTotal = () => {
    return semanas.reduce((total, semana) => total + (semana.volumenTotal || 0), 0);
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
            <Text style={styles.title}>Mesociclo</Text>
            <Text style={styles.subtitle}>Planificación de 4 semanas</Text>
          </View>
        </View>

        {/* Información del Mesociclo - Expandible */}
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
                <Text style={styles.cardSubtitle}>Datos básicos del mesociclo</Text>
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
                    <Text style={styles.inputLabel}>Número</Text>
                    <TextInput
                      style={styles.textInput}
                      value={mesociclo.numero.toString()}
                      onChangeText={(text) => setMesociclo({...mesociclo, numero: parseInt(text) || 1})}
                      keyboardType="numeric"
                    />
                  </View>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Etapa</Text>
                    <TextInput
                      style={styles.textInput}
                      value={mesociclo.etapa}
                      onChangeText={(text) => setMesociclo({...mesociclo, etapa: text})}
                    />
                  </View>
                  <View style={styles.inputGroup}>
                    <Text style={styles.inputLabel}>Semanas</Text>
                    <TextInput
                      style={styles.textInput}
                      value={mesociclo.semanas.toString()}
                      onChangeText={(text) => setMesociclo({...mesociclo, semanas: parseInt(text) || 4})}
                      keyboardType="numeric"
                    />
                  </View>
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Objetivo Principal</Text>
                  <TextInput
                    style={[styles.textInput, styles.textArea]}
                    value={mesociclo.objetivo}
                    onChangeText={(text) => setMesociclo({...mesociclo, objetivo: text})}
                    multiline
                    textAlignVertical="top"
                    placeholder="Describa el objetivo principal..."
                  />
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Configuración de Semanas - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('semanas')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="calendar-outline" size={20} color="#10B981" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Configuración por Semana</Text>
                <Text style={styles.cardSubtitle}>Volúmenes y características</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.semanas ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.semanas && (
            <View style={styles.cardContent}>
              {semanas.map((semana, index) => (
                <View key={index} style={styles.semanaCard}>
                  <TouchableOpacity 
                    style={styles.semanaHeader}
                    onPress={() => toggleSemana(index)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.semanaHeaderContent}>
                      <Text style={styles.semanaTitle}>Semana {semana.numero}</Text>
                      <View style={styles.semanaBadges}>
                        <View style={styles.semanaBadge}>
                          <Text style={styles.semanaBadgeText}>{semana.volumenTotal.toLocaleString()}</Text>
                        </View>
                        <View style={[styles.semanaBadge, styles.intensidadBadge]}>
                          <Text style={styles.semanaBadgeText}>{semana.intensidad}</Text>
                        </View>
                      </View>
                    </View>
                    <Ionicons 
                      name={semana.expanded ? "chevron-up" : "chevron-down"} 
                      size={16} 
                      color="#64748B" 
                    />
                  </TouchableOpacity>

                  {semana.expanded && (
                    <View style={styles.semanaContent}>
                      <View style={styles.inputRow}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Volumen Total</Text>
                          <TextInput
                            style={styles.textInput}
                            value={semana.volumenTotal.toString()}
                            onChangeText={(text) => updateSemanas(index, 'volumenTotal', parseInt(text) || 0)}
                            keyboardType="numeric"
                          />
                        </View>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Dinámica</Text>
                          <TextInput
                            style={styles.textInput}
                            value={semana.dinamicaCarga}
                            onChangeText={(text) => updateSemanas(index, 'dinamicaCarga', text)}
                          />
                        </View>
                      </View>

                      <View style={styles.inputRow}>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Intensidad</Text>
                          <TextInput
                            style={styles.textInput}
                            value={semana.intensidad}
                            onChangeText={(text) => updateSemanas(index, 'intensidad', text)}
                          />
                        </View>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Enfoque</Text>
                          <TextInput
                            style={styles.textInput}
                            value={semana.enfoque}
                            onChangeText={(text) => updateSemanas(index, 'enfoque', text)}
                          />
                        </View>
                      </View>
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Distribución de Capacidades - Expandible */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('capacidades')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="pie-chart-outline" size={20} color="#F59E0B" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Distribución de Capacidades</Text>
                <Text style={styles.cardSubtitle}>Porcentajes y ejercicios</Text>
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
              {distribucionCapacidades.map((capacidad, index) => (
                <View key={index} style={styles.capacidadCard}>
                  <TouchableOpacity 
                    style={styles.capacidadHeader}
                    onPress={() => toggleCapacidad(index)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.capacidadHeaderContent}>
                      <Text style={styles.capacidadName}>{capacidad.capacidad}</Text>
                      <View style={styles.porcentajeBadge}>
                        <Text style={styles.porcentajeText}>{capacidad.porcentaje}%</Text>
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
                          <Text style={styles.inputLabel}>Porcentaje</Text>
                          <TextInput
                            style={styles.textInput}
                            value={capacidad.porcentaje.toString()}
                            onChangeText={(text) => updateDistribucion(index, 'porcentaje', parseInt(text) || 0)}
                            keyboardType="numeric"
                          />
                        </View>
                        <View style={styles.inputGroup}>
                          <Text style={styles.inputLabel}>Volumen Semanal</Text>
                          <TextInput
                            style={styles.textInput}
                            value={capacidad.volumenSemanal.toString()}
                            onChangeText={(text) => updateDistribucion(index, 'volumenSemanal', parseInt(text) || 0)}
                            keyboardType="numeric"
                          />
                        </View>
                      </View>

                      <View style={styles.inputGroup}>
                        <Text style={styles.inputLabel}>Ejercicios Principales</Text>
                        <TextInput
                          style={[styles.textInput, styles.textArea]}
                          value={capacidad.ejercicios.join(', ')}
                          onChangeText={(text) => updateDistribucion(index, 'ejercicios', text.split(', '))}
                          multiline
                          textAlignVertical="top"
                          placeholder="Separar ejercicios por comas..."
                        />
                      </View>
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
              <Text style={styles.cardTitle}>Resumen del Mesociclo</Text>
              <Text style={styles.cardSubtitle}>Vista previa de la configuración</Text>
            </View>
          </View>

          <View style={styles.resumenContent}>
            <View style={styles.resumenStats}>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>{calcularVolumenTotal().toLocaleString()}</Text>
                <Text style={styles.resumenStatLabel}>Volumen Total</Text>
              </View>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>{mesociclo.semanas}</Text>
                <Text style={styles.resumenStatLabel}>Semanas</Text>
              </View>
              <View style={styles.resumenStat}>
                <Text style={styles.resumenStatValue}>{distribucionCapacidades.length}</Text>
                <Text style={styles.resumenStatLabel}>Capacidades</Text>
              </View>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity style={[styles.actionButton, styles.saveButton]}>
                <Ionicons name="save-outline" size={18} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Guardar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.actionButton, styles.generateButton]}>
                <Ionicons name="play-outline" size={18} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Generar</Text>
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
  semanaCard: {
    backgroundColor: "#334155",
    borderRadius: 8,
    overflow: "hidden",
  },
  semanaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
  },
  semanaHeaderContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  semanaTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
    minWidth: 80,
  },
  semanaBadges: {
    flexDirection: "row",
    gap: 6,
  },
  semanaBadge: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  intensidadBadge: {
    backgroundColor: "#10B981",
  },
  semanaBadgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  semanaContent: {
    padding: 12,
    paddingTop: 0,
    gap: 12,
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
  porcentajeBadge: {
    backgroundColor: "#F59E0B",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  porcentajeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  capacidadContent: {
    padding: 12,
    paddingTop: 0,
    gap: 12,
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
  generateButton: {
    backgroundColor: "#3B82F6",
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});