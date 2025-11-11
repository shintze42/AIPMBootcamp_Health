import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, Workout, WorkoutTemplate, Goal, AppState } from '../types';

const KEYS = {
  PROFILE: '@fittracker_profile',
  WORKOUTS: '@fittracker_workouts',
  TEMPLATES: '@fittracker_templates',
  GOALS: '@fittracker_goals',
};

// Profile
export const saveProfile = async (profile: UserProfile): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
  } catch (error) {
    console.error('Error saving profile:', error);
    throw error;
  }
};

export const getProfile = async (): Promise<UserProfile | null> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.PROFILE);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting profile:', error);
    return null;
  }
};

// Workouts
export const saveWorkouts = async (workouts: Workout[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.WORKOUTS, JSON.stringify(workouts));
  } catch (error) {
    console.error('Error saving workouts:', error);
    throw error;
  }
};

export const getWorkouts = async (): Promise<Workout[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.WORKOUTS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting workouts:', error);
    return [];
  }
};

export const addWorkout = async (workout: Workout): Promise<void> => {
  const workouts = await getWorkouts();
  workouts.push(workout);
  await saveWorkouts(workouts);
};

export const updateWorkout = async (workoutId: string, updatedWorkout: Workout): Promise<void> => {
  const workouts = await getWorkouts();
  const index = workouts.findIndex(w => w.id === workoutId);
  if (index !== -1) {
    workouts[index] = updatedWorkout;
    await saveWorkouts(workouts);
  }
};

export const deleteWorkout = async (workoutId: string): Promise<void> => {
  const workouts = await getWorkouts();
  const filtered = workouts.filter(w => w.id !== workoutId);
  await saveWorkouts(filtered);
};

// Workout Templates
export const saveTemplates = async (templates: WorkoutTemplate[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.TEMPLATES, JSON.stringify(templates));
  } catch (error) {
    console.error('Error saving templates:', error);
    throw error;
  }
};

export const getTemplates = async (): Promise<WorkoutTemplate[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.TEMPLATES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting templates:', error);
    return [];
  }
};

export const addTemplate = async (template: WorkoutTemplate): Promise<void> => {
  const templates = await getTemplates();
  templates.push(template);
  await saveTemplates(templates);
};

// Goals
export const saveGoals = async (goals: Goal[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.GOALS, JSON.stringify(goals));
  } catch (error) {
    console.error('Error saving goals:', error);
    throw error;
  }
};

export const getGoals = async (): Promise<Goal[]> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.GOALS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting goals:', error);
    return [];
  }
};

export const addGoal = async (goal: Goal): Promise<void> => {
  const goals = await getGoals();
  goals.push(goal);
  await saveGoals(goals);
};

export const updateGoal = async (goalId: string, updatedGoal: Goal): Promise<void> => {
  const goals = await getGoals();
  const index = goals.findIndex(g => g.id === goalId);
  if (index !== -1) {
    goals[index] = updatedGoal;
    await saveGoals(goals);
  }
};

export const deleteGoal = async (goalId: string): Promise<void> => {
  const goals = await getGoals();
  const filtered = goals.filter(g => g.id !== goalId);
  await saveGoals(filtered);
};

// Clear all data
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([
      KEYS.PROFILE,
      KEYS.WORKOUTS,
      KEYS.TEMPLATES,
      KEYS.GOALS,
    ]);
  } catch (error) {
    console.error('Error clearing data:', error);
    throw error;
  }
};
