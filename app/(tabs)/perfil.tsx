import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Alert,
  Modal,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function Perfil() {
  const [expandedSections, setExpandedSections] = useState({
    contacto: true,
    preferencias: false,
    acciones: false
  });

  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [editModal, setEditModal] = useState({ visible: false, field: '', value: '' });
  const [userData, setUserData] = useState({
    nombre: "Samuel Hiram",
    apellido: "Perez Camero",
    especialidad: "Entrenador de Fútbol Soccer",
    nivel: "Nivel Inicial",
    experiencia: "5 años",
    email: "samuel@entrenador.com",
    telefono: "+52 123 456 7890",
    atletasActivos: 12,
    macrociclosActivos: 3,
    evaluacionesPendientes: 5
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const openEditModal = (field, value) => {
    setEditModal({ visible: true, field, value });
  };

  const closeEditModal = () => {
    setEditModal({ visible: false, field: '', value: '' });
  };

  const saveEdit = () => {
    if (editModal.value.trim() === '') {
      Alert.alert('Error', 'El campo no puede estar vacío');
      return;
    }

    setUserData(prev => ({
      ...prev,
      [editModal.field]: editModal.value
    }));
    closeEditModal();
  };

  const handleAddAthlete = () => {
    setUserData(prev => ({
      ...prev,
      atletasActivos: prev.atletasActivos + 1
    }));
    Alert.alert('Éxito', 'Atleta agregado correctamente');
  };

  const handleExportData = () => {
    Alert.alert('Exportar', '¿Deseas exportar todos los datos?', [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Exportar', 
        onPress: () => Alert.alert('Éxito', 'Datos exportados correctamente')
      }
    ]);
  };

  const handleLogout = () => {
    Alert.alert('Cerrar Sesión', '¿Estás seguro de que quieres cerrar sesión?', [
      { text: 'Cancelar', style: 'cancel' },
      { 
        text: 'Cerrar Sesión', 
        style: 'destructive',
        onPress: () => Alert.alert('Sesión cerrada', 'Has cerrado sesión correctamente')
      }
    ]);
  };

  return (
    <View style={styles.container}>
      {/* Header Compacto */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Perfil</Text>
          <Text style={styles.subtitle}>Gestión de cuenta y preferencias</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header del Usuario - Editable */}
        <View style={styles.userCard}>
          <LinearGradient
            colors={["#1E293B", "#334155"]}
            style={styles.userGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.userHeader}>
              <TouchableOpacity 
                style={styles.avatarContainer}
                onPress={() => openEditModal('avatar', 'Cambiar foto')}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {userData.nombre.charAt(0)}{userData.apellido.charAt(0)}
                  </Text>
                </View>
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                </View>
                <View style={styles.editAvatarOverlay}>
                  <Ionicons name="camera" size={16} color="#FFFFFF" />
                </View>
              </TouchableOpacity>
              
              <View style={styles.userInfo}>
                <TouchableOpacity 
                  style={styles.editableField}
                  onPress={() => openEditModal('nombre', userData.nombre)}
                >
                  <Text style={styles.userName}>{userData.nombre}</Text>
                  <Ionicons name="pencil-outline" size={14} color="#64748B" />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.editableField}
                  onPress={() => openEditModal('apellido', userData.apellido)}
                >
                  <Text style={styles.userName}>{userData.apellido}</Text>
                  <Ionicons name="pencil-outline" size={14} color="#64748B" />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.editableField}
                  onPress={() => openEditModal('especialidad', userData.especialidad)}
                >
                  <Text style={styles.userSpecialty}>{userData.especialidad}</Text>
                  <Ionicons name="pencil-outline" size={12} color="#64748B" />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.editableField}
                  onPress={() => openEditModal('nivel', userData.nivel)}
                >
                  <Text style={styles.userLevel}>{userData.nivel}</Text>
                  <Ionicons name="pencil-outline" size={12} color="#64748B" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <TouchableOpacity onPress={() => openEditModal('atletasActivos', userData.atletasActivos.toString())}>
                  <Text style={styles.statNumber}>{userData.atletasActivos}</Text>
                  <Text style={styles.statLabel}>Atletas</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <TouchableOpacity onPress={() => openEditModal('macrociclosActivos', userData.macrociclosActivos.toString())}>
                  <Text style={styles.statNumber}>{userData.macrociclosActivos}</Text>
                  <Text style={styles.statLabel}>Macrociclos</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <TouchableOpacity onPress={() => openEditModal('evaluacionesPendientes', userData.evaluacionesPendientes.toString())}>
                  <Text style={styles.statNumber}>{userData.evaluacionesPendientes}</Text>
                  <Text style={styles.statLabel}>Pendientes</Text>
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Información de Contacto - Expandible y Editable */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('contacto')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="person-outline" size={20} color="#3B82F6" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Información de Contacto</Text>
                <Text style={styles.cardSubtitle}>Datos personales y contacto</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.contacto ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.contacto && (
            <View style={styles.cardContent}>
              <TouchableOpacity 
                style={styles.contactItem}
                onPress={() => openEditModal('email', userData.email)}
              >
                <View style={styles.contactIcon}>
                  <Ionicons name="mail-outline" size={18} color="#3B82F6" />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>Email</Text>
                  <Text style={styles.contactText}>{userData.email}</Text>
                </View>
                <Ionicons name="pencil-outline" size={16} color="#64748B" />
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.contactItem}
                onPress={() => openEditModal('telefono', userData.telefono)}
              >
                <View style={styles.contactIcon}>
                  <Ionicons name="call-outline" size={18} color="#10B981" />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>Teléfono</Text>
                  <Text style={styles.contactText}>{userData.telefono}</Text>
                </View>
                <Ionicons name="pencil-outline" size={16} color="#64748B" />
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.contactItem}
                onPress={() => openEditModal('experiencia', userData.experiencia)}
              >
                <View style={styles.contactIcon}>
                  <Ionicons name="time-outline" size={18} color="#F59E0B" />
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactLabel}>Experiencia</Text>
                  <Text style={styles.contactText}>{userData.experiencia}</Text>
                </View>
                <Ionicons name="pencil-outline" size={16} color="#64748B" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Preferencias - Expandible y Editables */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('preferencias')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="settings-outline" size={20} color="#10B981" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Preferencias</Text>
                <Text style={styles.cardSubtitle}>Configuración de la aplicación</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.preferencias ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.preferencias && (
            <View style={styles.cardContent}>
              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <View style={[styles.settingIcon, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                    <Ionicons name="notifications-outline" size={18} color="#3B82F6" />
                  </View>
                  <View>
                    <Text style={styles.settingText}>Notificaciones</Text>
                    <Text style={styles.settingDescription}>Recibir alertas y recordatorios</Text>
                  </View>
                </View>
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{ false: "#475569", true: "#3B82F6" }}
                  thumbColor={notifications ? "#FFFFFF" : "#94A3B8"}
                />
              </View>
              
              <View style={styles.settingItem}>
                <View style={styles.settingInfo}>
                  <View style={[styles.settingIcon, { backgroundColor: 'rgba(100, 116, 139, 0.1)' }]}>
                    <Ionicons name="moon-outline" size={18} color="#64748B" />
                  </View>
                  <View>
                    <Text style={styles.settingText}>Modo Oscuro</Text>
                    <Text style={styles.settingDescription}>Tema oscuro de la aplicación</Text>
                  </View>
                </View>
                <Switch
                  value={darkMode}
                  onValueChange={setDarkMode}
                  trackColor={{ false: "#475569", true: "#64748B" }}
                  thumbColor={darkMode ? "#FFFFFF" : "#94A3B8"}
                />
              </View>
            </View>
          )}
        </View>

        {/* Acciones Rápidas - Expandible y Ejecutables */}
        <View style={styles.card}>
          <TouchableOpacity 
            style={styles.cardHeader}
            onPress={() => toggleSection('acciones')}
            activeOpacity={0.7}
          >
            <View style={styles.cardHeaderContent}>
              <Ionicons name="flash-outline" size={20} color="#F59E0B" />
              <View style={styles.cardTitleContainer}>
                <Text style={styles.cardTitle}>Acciones Rápidas</Text>
                <Text style={styles.cardSubtitle}>Funciones principales</Text>
              </View>
            </View>
            <Ionicons 
              name={expandedSections.acciones ? "chevron-up" : "chevron-down"} 
              size={20} 
              color="#64748B" 
            />
          </TouchableOpacity>

          {expandedSections.acciones && (
            <View style={styles.cardContent}>
              <TouchableOpacity style={styles.actionButton} onPress={handleAddAthlete}>
                <View style={[styles.actionIcon, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                  <Ionicons name="person-add-outline" size={20} color="#3B82F6" />
                </View>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionText}>Agregar Atleta</Text>
                  <Text style={styles.actionDescription}>Registrar nuevo deportista</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#64748B" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionButton} onPress={handleExportData}>
                <View style={[styles.actionIcon, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                  <Ionicons name="download-outline" size={20} color="#10B981" />
                </View>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionText}>Exportar Datos</Text>
                  <Text style={styles.actionDescription}>Descargar reportes completos</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#64748B" />
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionButton}>
                <View style={[styles.actionIcon, { backgroundColor: 'rgba(139, 92, 246, 0.1)' }]}>
                  <Ionicons name="settings-outline" size={20} color="#8B5CF6" />
                </View>
                <View style={styles.actionInfo}>
                  <Text style={styles.actionText}>Configuración Avanzada</Text>
                  <Text style={styles.actionDescription}>Ajustes detallados</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#64748B" />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Acciones de Cuenta - Ejecutables */}
        <View style={styles.card}>
          <TouchableOpacity style={styles.accountAction}>
            <View style={[styles.accountIcon, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
              <Ionicons name="help-circle-outline" size={18} color="#3B82F6" />
            </View>
            <Text style={styles.accountActionText}>Centro de Ayuda</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.accountAction} onPress={handleLogout}>
            <View style={[styles.accountIcon, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
              <Ionicons name="log-out-outline" size={18} color="#EF4444" />
            </View>
            <Text style={[styles.accountActionText, styles.logoutText]}>Cerrar Sesión</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal de Edición */}
      <Modal
        visible={editModal.visible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeEditModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Editar {editModal.field}</Text>
            
            <TextInput
              style={styles.modalInput}
              value={editModal.value}
              onChangeText={(text) => setEditModal(prev => ({ ...prev, value: text }))}
              placeholder={`Ingresa ${editModal.field}`}
              placeholderTextColor="#64748B"
              autoFocus={true}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalButtonCancel} onPress={closeEditModal}>
                <Text style={styles.modalButtonTextCancel}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.modalButtonSave} onPress={saveEdit}>
                <Text style={styles.modalButtonTextSave}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  userCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  userGradient: {
    padding: 20,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  editAvatarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0,
  },
  userInfo: {
    flex: 1,
  },
  editableField: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  userSpecialty: {
    fontSize: 14,
    color: '#E2E8F0',
  },
  userLevel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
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
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#334155',
    borderRadius: 8,
  },
  contactIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 2,
  },
  contactText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#334155',
    borderRadius: 8,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: '#94A3B8',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#334155',
    borderRadius: 8,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  actionInfo: {
    flex: 1,
  },
  actionText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
    marginBottom: 2,
  },
  actionDescription: {
    fontSize: 12,
    color: '#94A3B8',
  },
  accountAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  accountIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  accountActionText: {
    flex: 1,
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  logoutText: {
    color: '#EF4444',
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    borderWidth: 1,
    borderColor: '#334155',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalInput: {
    backgroundColor: '#334155',
    borderRadius: 8,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#475569',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButtonCancel: {
    flex: 1,
    backgroundColor: '#334155',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  modalButtonSave: {
    flex: 1,
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    padding: 14,
    alignItems: 'center',
  },
  modalButtonTextCancel: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalButtonTextSave: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});