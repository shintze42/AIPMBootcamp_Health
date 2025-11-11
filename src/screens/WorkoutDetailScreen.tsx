import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Workout, Exercise } from '../types';
import { getWorkouts, updateWorkout } from '../services/storage';

export default function WorkoutDetailScreen({ route, navigation }: any) {
  const { workoutId } = route.params;
  const [workout, setWorkout] = useState<Workout | null>(null);

  useEffect(() => {
    loadWorkout();
  }, []);

  const loadWorkout = async () => {
    const workouts = await getWorkouts();
    const found = workouts.find((w) => w.id === workoutId);
    if (found) {
      setWorkout(found);
    }
  };

  const saveWorkout = async (updatedWorkout: Workout) => {
    await updateWorkout(workoutId, updatedWorkout);
    setWorkout(updatedWorkout);
  };

  const toggleSetCompleted = (exerciseIndex: number, setIndex: number) => {
    if (!workout) return;
    const updated = { ...workout };
    updated.exercises[exerciseIndex].sets[setIndex].completed =
      !updated.exercises[exerciseIndex].sets[setIndex].completed;
    saveWorkout(updated);
  };

  const updateSetWeight = (exerciseIndex: number, setIndex: number, weight: string) => {
    if (!workout) return;
    const updated = { ...workout };
    updated.exercises[exerciseIndex].sets[setIndex].weight = parseFloat(weight) || 0;
    saveWorkout(updated);
  };

  const updateSetReps = (exerciseIndex: number, setIndex: number, reps: string) => {
    if (!workout) return;
    const updated = { ...workout };
    updated.exercises[exerciseIndex].sets[setIndex].reps = parseInt(reps) || 0;
    saveWorkout(updated);
  };

  const completeWorkout = () => {
    if (!workout) return;

    const allSetsCompleted = workout.exercises.every((ex) =>
      ex.sets.every((s) => s.completed)
    );

    if (!allSetsCompleted) {
      Alert.alert(
        'Incomplete Workout',
        'Not all sets are completed. Complete anyway?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Complete',
            onPress: () => {
              const updated = { ...workout, completed: true };
              saveWorkout(updated);
              navigation.goBack();
            },
          },
        ]
      );
    } else {
      const updated = { ...workout, completed: true };
      saveWorkout(updated);
      Alert.alert('Workout Complete!', 'Great job! 💪');
      navigation.goBack();
    }
  };

  if (!workout) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const totalSets = workout.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
  const completedSets = workout.exercises.reduce(
    (sum, ex) => sum + ex.sets.filter((s) => s.completed).length,
    0
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{workout.name}</Text>
          <Text style={styles.subtitle}>
            {completedSets}/{totalSets} sets completed
          </Text>
        </View>
        <TouchableOpacity style={styles.completeButton} onPress={completeWorkout}>
          <Text style={styles.completeButtonText}>Finish</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {workout.exercises.map((exercise, exerciseIndex) => (
          <View key={exercise.id} style={styles.exerciseCard}>
            <Text style={styles.exerciseName}>{exercise.name}</Text>
            <Text style={styles.muscleGroup}>{exercise.muscleGroup}</Text>

            <View style={styles.setsHeader}>
              <Text style={styles.setHeaderText}>Set</Text>
              <Text style={styles.setHeaderText}>Reps</Text>
              <Text style={styles.setHeaderText}>Weight (kg)</Text>
              <Text style={styles.setHeaderText}>✓</Text>
            </View>

            {exercise.sets.map((set, setIndex) => (
              <View key={setIndex} style={styles.setRow}>
                <Text style={styles.setNumber}>{setIndex + 1}</Text>

                <TextInput
                  style={styles.setInput}
                  value={set.reps.toString()}
                  onChangeText={(text) => updateSetReps(exerciseIndex, setIndex, text)}
                  keyboardType="number-pad"
                />

                <TextInput
                  style={styles.setInput}
                  value={set.weight.toString()}
                  onChangeText={(text) => updateSetWeight(exerciseIndex, setIndex, text)}
                  keyboardType="decimal-pad"
                />

                <TouchableOpacity
                  style={[styles.checkbox, set.completed && styles.checkboxChecked]}
                  onPress={() => toggleSetCompleted(exerciseIndex, setIndex)}
                >
                  {set.completed && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  completeButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  completeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  exerciseCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  muscleGroup: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 16,
  },
  setsHeader: {
    flexDirection: 'row',
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    marginBottom: 8,
  },
  setHeaderText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
  },
  setRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  setNumber: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  setInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 8,
    textAlign: 'center',
    fontSize: 16,
    marginHorizontal: 4,
  },
  checkbox: {
    flex: 1,
    width: 32,
    height: 32,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#34C759',
    borderColor: '#34C759',
  },
  checkmark: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
