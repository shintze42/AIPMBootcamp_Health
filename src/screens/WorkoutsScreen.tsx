import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import { Workout, WorkoutTemplate, UserProfile } from '../types';
import { getWorkouts, getTemplates, addWorkout, saveTemplates, getProfile } from '../services/storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { defaultWorkoutTemplates } from '../data/workoutTemplates';

export default function WorkoutsScreen() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);
  const [showTemplates, setShowTemplates] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    loadData();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [])
  );

  const loadData = async () => {
    const loadedWorkouts = await getWorkouts();
    const loadedProfile = await getProfile();
    let loadedTemplates = await getTemplates();

    // If no templates exist, initialize with defaults
    if (loadedTemplates.length === 0) {
      await saveTemplates(defaultWorkoutTemplates);
      loadedTemplates = defaultWorkoutTemplates;
    }

    // Filter templates by user's fitness level if profile exists
    if (loadedProfile?.fitnessLevel) {
      loadedTemplates = loadedTemplates.filter((template) =>
        template.fitnessLevel.includes(loadedProfile.fitnessLevel)
      );
    }

    setProfile(loadedProfile);
    setWorkouts(loadedWorkouts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    setTemplates(loadedTemplates);
  };

  const startWorkoutFromTemplate = async (template: WorkoutTemplate) => {
    const newWorkout: Workout = {
      id: Date.now().toString(),
      name: template.name,
      date: new Date().toISOString(),
      completed: false,
      exercises: template.exercises.map((ex) => ({
        id: Date.now().toString() + Math.random(),
        name: ex.name,
        muscleGroup: ex.muscleGroup,
        sets: Array.from({ length: ex.targetSets }, () => ({
          reps: ex.targetReps,
          weight: 0,
          completed: false,
        })),
        notes: '',
      })),
    };

    await addWorkout(newWorkout);
    await loadData();
    // Navigate to workout detail
    (navigation as any).navigate('WorkoutDetail', { workoutId: newWorkout.id });
  };

  const renderWorkout = ({ item }: { item: Workout }) => {
    const date = new Date(item.date);
    const completedExercises = item.exercises.filter((e) => e.sets.every((s) => s.completed)).length;

    return (
      <TouchableOpacity
        style={styles.workoutCard}
        onPress={() => (navigation as any).navigate('WorkoutDetail', { workoutId: item.id })}
      >
        <View style={styles.workoutHeader}>
          <Text style={styles.workoutName}>{item.name}</Text>
          {item.completed && <View style={styles.completedBadge}><Text style={styles.badgeText}>✓</Text></View>}
        </View>
        <Text style={styles.workoutDate}>{date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</Text>
        <Text style={styles.workoutInfo}>
          {completedExercises}/{item.exercises.length} exercises completed
        </Text>
      </TouchableOpacity>
    );
  };

  const renderTemplate = ({ item }: { item: WorkoutTemplate }) => {
    return (
      <TouchableOpacity
        style={styles.templateCard}
        onPress={() => {
          Alert.alert(
            'Start Workout',
            `Start "${item.name}"?`,
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Start', onPress: () => startWorkoutFromTemplate(item) },
            ]
          );
        }}
      >
        <Text style={styles.templateName}>{item.name}</Text>
        <Text style={styles.templateDescription}>{item.description}</Text>
        <Text style={styles.templateExercises}>{item.exercises.length} exercises</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{showTemplates ? 'Workout Templates' : 'My Workouts'}</Text>
        <TouchableOpacity onPress={() => setShowTemplates(!showTemplates)}>
          <Text style={styles.toggleButton}>{showTemplates ? 'View History' : 'New Workout'}</Text>
        </TouchableOpacity>
      </View>

      {showTemplates ? (
        <FlatList
          data={templates}
          renderItem={renderTemplate}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No workout templates available</Text>
          }
        />
      ) : (
        <FlatList
          data={workouts}
          renderItem={renderWorkout}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No workouts yet</Text>
              <TouchableOpacity style={styles.startButton} onPress={() => setShowTemplates(true)}>
                <Text style={styles.startButtonText}>Start Your First Workout</Text>
              </TouchableOpacity>
            </View>
          }
        />
      )}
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  toggleButton: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  workoutCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  workoutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  workoutName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  completedBadge: {
    backgroundColor: '#34C759',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  workoutDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  workoutInfo: {
    fontSize: 14,
    color: '#999',
  },
  templateCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  templateName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  templateDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  templateExercises: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 20,
  },
  startButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
