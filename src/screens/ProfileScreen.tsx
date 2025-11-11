import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { getProfile, saveProfile, clearAllData } from '../services/storage';
import { UserProfile } from '../types';
import { calculateBMR, calculateTDEE } from '../utils/calculations';

export default function ProfileScreen({ navigation }: any) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editField, setEditField] = useState<keyof UserProfile | null>(null);
  const [editValue, setEditValue] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const loadedProfile = await getProfile();
    setProfile(loadedProfile);
  };

  const handleResetApp = () => {
    Alert.alert(
      'Reset App',
      'This will delete all your data including workouts, goals, and profile. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            // This would normally navigate back to onboarding
            Alert.alert('App Reset', 'Restart the app to begin again.');
          },
        },
      ]
    );
  };

  const handleEditField = (field: keyof UserProfile) => {
    if (!profile) return;
    setEditField(field);
    setEditValue(profile[field]?.toString() || '');
    setEditModalVisible(true);
  };

  const handleSaveEdit = async () => {
    if (!profile || !editField) return;

    let value: any = editValue;

    // Parse numeric fields
    if (['age', 'weight', 'height', 'workoutDaysPerWeek', 'workoutDuration'].includes(editField)) {
      value = parseFloat(editValue);
      if (isNaN(value)) {
        Alert.alert('Invalid Input', 'Please enter a valid number');
        return;
      }
    }

    const updatedProfile = { ...profile, [editField]: value };

    // Recalculate BMR and TDEE if relevant fields changed
    if (['age', 'weight', 'height', 'gender', 'activityLevel'].includes(editField)) {
      updatedProfile.bmr = calculateBMR(
        updatedProfile.weight,
        updatedProfile.height,
        updatedProfile.age,
        updatedProfile.gender
      );
      updatedProfile.tdee = calculateTDEE(updatedProfile.bmr, updatedProfile.activityLevel);
    }

    await saveProfile(updatedProfile);
    await loadProfile();
    setEditModalVisible(false);
    setEditField(null);
    setEditValue('');
  };

  if (!profile) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.emptyText}>Loading...</Text>
      </View>
    );
  }

  const goalLabels: Record<string, string> = {
    lose_weight: 'Lose Weight',
    build_muscle: 'Build Muscle',
    increase_strength: 'Increase Strength',
    improve_endurance: 'Improve Endurance',
    general_fitness: 'General Fitness',
  };

  const activityLabels: Record<string, string> = {
    sedentary: 'Sedentary',
    light: 'Lightly Active',
    moderate: 'Moderately Active',
    active: 'Active',
    very_active: 'Very Active',
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Information</Text>

        <TouchableOpacity style={styles.row} onPress={() => handleEditField('age')}>
          <Text style={styles.rowLabel}>Age</Text>
          <Text style={styles.rowValue}>{profile.age} years</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row} onPress={() => handleEditField('gender')}>
          <Text style={styles.rowLabel}>Gender</Text>
          <Text style={styles.rowValue}>{profile.gender}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row} onPress={() => handleEditField('weight')}>
          <Text style={styles.rowLabel}>Weight</Text>
          <Text style={styles.rowValue}>{profile.weight} kg</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row} onPress={() => handleEditField('height')}>
          <Text style={styles.rowLabel}>Height</Text>
          <Text style={styles.rowValue}>{profile.height} cm</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fitness Information</Text>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Fitness Level</Text>
          <Text style={styles.rowValue}>{profile.fitnessLevel}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Primary Goal</Text>
          <Text style={styles.rowValue}>{goalLabels[profile.primaryGoal]}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.rowLabel}>Activity Level</Text>
          <Text style={styles.rowValue}>{activityLabels[profile.activityLevel]}</Text>
        </View>

        <TouchableOpacity style={styles.row} onPress={() => handleEditField('workoutDaysPerWeek')}>
          <Text style={styles.rowLabel}>Workout Days/Week</Text>
          <Text style={styles.rowValue}>{profile.workoutDaysPerWeek} days</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row} onPress={() => handleEditField('workoutDuration')}>
          <Text style={styles.rowLabel}>Workout Duration</Text>
          <Text style={styles.rowValue}>{profile.workoutDuration} min</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Equipment</Text>
        <Text style={styles.equipmentText}>
          {profile.availableEquipment.join(', ').replace(/_/g, ' ')}
        </Text>
        {profile.injuries && (
          <>
            <Text style={styles.sectionTitle}>Injuries/Limitations</Text>
            <Text style={styles.equipmentText}>{profile.injuries}</Text>
          </>
        )}
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={handleResetApp}>
        <Text style={styles.resetButtonText}>Reset App</Text>
      </TouchableOpacity>

      <Modal visible={editModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit {editField?.replace(/_/g, ' ')}</Text>

            <TextInput
              style={styles.input}
              value={editValue}
              onChangeText={setEditValue}
              keyboardType={
                ['age', 'weight', 'height', 'workoutDaysPerWeek', 'workoutDuration'].includes(
                  editField || ''
                )
                  ? 'decimal-pad'
                  : 'default'
              }
              autoFocus
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => {
                  setEditModalVisible(false);
                  setEditField(null);
                  setEditValue('');
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveEdit}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  section: {
    backgroundColor: '#fff',
    marginTop: 16,
    paddingVertical: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#999',
    textTransform: 'uppercase',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  rowLabel: {
    fontSize: 16,
    color: '#1a1a1a',
  },
  rowValue: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  equipmentText: {
    fontSize: 14,
    color: '#666',
    paddingHorizontal: 20,
    paddingBottom: 12,
    textTransform: 'capitalize',
  },
  resetButton: {
    backgroundColor: '#FF3B30',
    marginHorizontal: 16,
    marginTop: 32,
    marginBottom: 40,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 20,
    textTransform: 'capitalize',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
