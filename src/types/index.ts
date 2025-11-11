export interface Exercise {
  id: string;
  name: string;
  sets: Set[];
  notes?: string;
  muscleGroup: string;
}

export interface Set {
  reps: number;
  weight: number;
  completed: boolean;
}

export interface Workout {
  id: string;
  name: string;
  date: string;
  exercises: Exercise[];
  duration?: number;
  completed: boolean;
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  description: string;
  exercises: {
    name: string;
    muscleGroup: string;
    targetSets: number;
    targetReps: number;
    restTime?: number;
  }[];
  fitnessLevel: FitnessLevel[];
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  completed: boolean;
  type: 'weight' | 'strength' | 'endurance' | 'custom';
  targetValue?: number;
  currentValue?: number;
  unit?: string;
}

export interface NutritionRecommendation {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  waterIntake: number;
}

export type FitnessLevel = 'beginner' | 'intermediate' | 'advanced';
export type Gender = 'male' | 'female' | 'other';
export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
export type FitnessGoal = 'lose_weight' | 'build_muscle' | 'increase_strength' | 'improve_endurance' | 'general_fitness';
export type Equipment = 'full_gym' | 'home_gym' | 'minimal' | 'bodyweight';

export interface UserProfile {
  // Personal Info
  age: number;
  gender: Gender;
  weight: number; // kg
  height: number; // cm

  // Fitness Assessment
  fitnessLevel: FitnessLevel;
  primaryGoal: FitnessGoal;

  // Lifestyle
  activityLevel: ActivityLevel;
  workoutDaysPerWeek: number;
  workoutDuration: number; // minutes

  // Equipment & Preferences
  availableEquipment: Equipment[];
  injuries?: string;
  exercisePreferences?: string;

  // Calculated
  bmr?: number;
  tdee?: number;

  // Onboarding
  hasCompletedOnboarding: boolean;
  onboardingDate?: string;
}

export interface AppState {
  profile: UserProfile | null;
  workouts: Workout[];
  workoutTemplates: WorkoutTemplate[];
  goals: Goal[];
}
