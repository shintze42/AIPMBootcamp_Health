import { supabase } from './supabase';
import { UserProfile, Workout, WorkoutTemplate, Goal } from '../types';

// =====================================================
// PROFILE FUNCTIONS
// =====================================================

export const saveProfile = async (profile: UserProfile): Promise<void> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('No user logged in');

    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        age: profile.age,
        gender: profile.gender,
        weight: profile.weight,
        height: profile.height,
        fitness_level: profile.fitnessLevel,
        primary_goal: profile.primaryGoal,
        activity_level: profile.activityLevel,
        workout_days_per_week: profile.workoutDaysPerWeek,
        workout_duration: profile.workoutDuration,
        available_equipment: profile.availableEquipment,
        injuries: profile.injuries,
        exercise_preferences: profile.exercisePreferences,
        bmr: profile.bmr,
        tdee: profile.tdee,
        has_completed_onboarding: profile.hasCompletedOnboarding,
        onboarding_date: profile.onboardingDate,
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error saving profile:', error);
    throw error;
  }
};

export const getProfile = async (): Promise<UserProfile | null> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) throw error;
    if (!data) return null;

    return {
      age: data.age,
      gender: data.gender,
      weight: data.weight,
      height: data.height,
      fitnessLevel: data.fitness_level,
      primaryGoal: data.primary_goal,
      activityLevel: data.activity_level,
      workoutDaysPerWeek: data.workout_days_per_week,
      workoutDuration: data.workout_duration,
      availableEquipment: data.available_equipment,
      injuries: data.injuries,
      exercisePreferences: data.exercise_preferences,
      bmr: data.bmr,
      tdee: data.tdee,
      hasCompletedOnboarding: data.has_completed_onboarding,
      onboardingDate: data.onboarding_date,
    };
  } catch (error) {
    console.error('Error getting profile:', error);
    return null;
  }
};

// =====================================================
// WORKOUT FUNCTIONS
// =====================================================

export const saveWorkouts = async (workouts: Workout[]): Promise<void> => {
  console.warn('saveWorkouts is deprecated with Supabase, use addWorkout/updateWorkout instead');
};

export const getWorkouts = async (): Promise<Workout[]> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('workouts')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false });

    if (error) throw error;

    return data.map((w) => ({
      id: w.id,
      name: w.name,
      date: w.date,
      completed: w.completed,
      duration: w.duration,
      exercises: w.exercises,
    }));
  } catch (error) {
    console.error('Error getting workouts:', error);
    return [];
  }
};

export const addWorkout = async (workout: Workout): Promise<void> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('No user logged in');

    const { error } = await supabase
      .from('workouts')
      .insert({
        user_id: user.id,
        name: workout.name,
        date: workout.date,
        completed: workout.completed,
        duration: workout.duration,
        exercises: workout.exercises,
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error adding workout:', error);
    throw error;
  }
};

export const updateWorkout = async (workoutId: string, updatedWorkout: Workout): Promise<void> => {
  try {
    const { error } = await supabase
      .from('workouts')
      .update({
        name: updatedWorkout.name,
        date: updatedWorkout.date,
        completed: updatedWorkout.completed,
        duration: updatedWorkout.duration,
        exercises: updatedWorkout.exercises,
      })
      .eq('id', workoutId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating workout:', error);
    throw error;
  }
};

export const deleteWorkout = async (workoutId: string): Promise<void> => {
  try {
    const { error} = await supabase
      .from('workouts')
      .delete()
      .eq('id', workoutId);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting workout:', error);
    throw error;
  }
};

// =====================================================
// WORKOUT TEMPLATES FUNCTIONS
// =====================================================

export const saveTemplates = async (templates: WorkoutTemplate[]): Promise<void> => {
  try {
    const { error } = await supabase
      .from('workout_templates')
      .upsert(
        templates.map((t) => ({
          id: t.id,
          user_id: null,
          name: t.name,
          description: t.description,
          fitness_level: t.fitnessLevel,
          exercises: t.exercises,
          is_public: true,
        }))
      );

    if (error) throw error;
  } catch (error) {
    console.error('Error saving templates:', error);
    throw error;
  }
};

export const getTemplates = async (): Promise<WorkoutTemplate[]> => {
  try {
    const { data, error } = await supabase
      .from('workout_templates')
      .select('*');

    if (error) throw error;

    return data.map((t) => ({
      id: t.id,
      name: t.name,
      description: t.description,
      fitnessLevel: t.fitness_level,
      exercises: t.exercises,
    }));
  } catch (error) {
    console.error('Error getting templates:', error);
    return [];
  }
};

export const addTemplate = async (template: WorkoutTemplate): Promise<void> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('No user logged in');

    const { error } = await supabase
      .from('workout_templates')
      .insert({
        user_id: user.id,
        name: template.name,
        description: template.description,
        fitness_level: template.fitnessLevel,
        exercises: template.exercises,
        is_public: false,
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error adding template:', error);
    throw error;
  }
};

// =====================================================
// GOALS FUNCTIONS
// =====================================================

export const saveGoals = async (goals: Goal[]): Promise<void> => {
  console.warn('saveGoals is deprecated with Supabase, use addGoal/updateGoal instead');
};

export const getGoals = async (): Promise<Goal[]> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map((g) => ({
      id: g.id,
      title: g.title,
      description: g.description,
      targetDate: g.target_date,
      completed: g.completed,
      type: g.type,
      targetValue: g.target_value,
      currentValue: g.current_value,
      unit: g.unit,
    }));
  } catch (error) {
    console.error('Error getting goals:', error);
    return [];
  }
};

export const addGoal = async (goal: Goal): Promise<void> => {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('No user logged in');

    const { error } = await supabase
      .from('goals')
      .insert({
        user_id: user.id,
        title: goal.title,
        description: goal.description,
        type: goal.type,
        target_date: goal.targetDate,
        target_value: goal.targetValue,
        current_value: goal.currentValue,
        unit: goal.unit,
        completed: goal.completed,
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error adding goal:', error);
    throw error;
  }
};

export const updateGoal = async (goalId: string, updatedGoal: Goal): Promise<void> => {
  try {
    const { error } = await supabase
      .from('goals')
      .update({
        title: updatedGoal.title,
        description: updatedGoal.description,
        type: updatedGoal.type,
        target_date: updatedGoal.targetDate,
        target_value: updatedGoal.targetValue,
        current_value: updatedGoal.currentValue,
        unit: updatedGoal.unit,
        completed: updatedGoal.completed,
      })
      .eq('id', goalId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating goal:', error);
    throw error;
  }
};

export const deleteGoal = async (goalId: string): Promise<void> => {
  try {
    const { error } = await supabase
      .from('goals')
      .delete()
      .eq('id', goalId);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting goal:', error);
    throw error;
  }
};

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

export const clearAllData = async (): Promise<void> => {
  console.warn('clearAllData is not implemented for Supabase - data is managed by RLS policies');
};
