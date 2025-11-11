import { WorkoutTemplate } from '../types';

export const defaultWorkoutTemplates: WorkoutTemplate[] = [
  // BEGINNER TEMPLATES
  {
    id: 'beginner-full-body-1',
    name: 'Full Body Workout A',
    description: 'Beginner-friendly full body routine focusing on compound movements',
    fitnessLevel: ['beginner'],
    exercises: [
      { name: 'Bodyweight Squats', muscleGroup: 'Legs', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Push-ups (Knee or Regular)', muscleGroup: 'Chest', targetSets: 3, targetReps: 10, restTime: 60 },
      { name: 'Dumbbell Rows', muscleGroup: 'Back', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Dumbbell Shoulder Press', muscleGroup: 'Shoulders', targetSets: 3, targetReps: 10, restTime: 60 },
      { name: 'Plank', muscleGroup: 'Core', targetSets: 3, targetReps: 30, restTime: 45 },
    ],
  },
  {
    id: 'beginner-full-body-2',
    name: 'Full Body Workout B',
    description: 'Alternative full body routine for beginners',
    fitnessLevel: ['beginner'],
    exercises: [
      { name: 'Goblet Squats', muscleGroup: 'Legs', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Incline Push-ups', muscleGroup: 'Chest', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Lat Pulldowns', muscleGroup: 'Back', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Lateral Raises', muscleGroup: 'Shoulders', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Dead Bug', muscleGroup: 'Core', targetSets: 3, targetReps: 10, restTime: 45 },
    ],
  },

  // INTERMEDIATE TEMPLATES
  {
    id: 'intermediate-push',
    name: 'Push Day (Chest, Shoulders, Triceps)',
    description: 'Intermediate push workout for upper body',
    fitnessLevel: ['intermediate', 'advanced'],
    exercises: [
      { name: 'Barbell Bench Press', muscleGroup: 'Chest', targetSets: 4, targetReps: 8, restTime: 90 },
      { name: 'Incline Dumbbell Press', muscleGroup: 'Chest', targetSets: 3, targetReps: 10, restTime: 75 },
      { name: 'Overhead Press', muscleGroup: 'Shoulders', targetSets: 4, targetReps: 8, restTime: 90 },
      { name: 'Lateral Raises', muscleGroup: 'Shoulders', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Tricep Dips', muscleGroup: 'Triceps', targetSets: 3, targetReps: 10, restTime: 60 },
      { name: 'Tricep Pushdowns', muscleGroup: 'Triceps', targetSets: 3, targetReps: 12, restTime: 60 },
    ],
  },
  {
    id: 'intermediate-pull',
    name: 'Pull Day (Back, Biceps)',
    description: 'Intermediate pull workout for back and biceps',
    fitnessLevel: ['intermediate', 'advanced'],
    exercises: [
      { name: 'Deadlifts', muscleGroup: 'Back', targetSets: 4, targetReps: 6, restTime: 120 },
      { name: 'Pull-ups/Lat Pulldowns', muscleGroup: 'Back', targetSets: 4, targetReps: 8, restTime: 90 },
      { name: 'Barbell Rows', muscleGroup: 'Back', targetSets: 4, targetReps: 8, restTime: 90 },
      { name: 'Face Pulls', muscleGroup: 'Back', targetSets: 3, targetReps: 15, restTime: 60 },
      { name: 'Barbell Curls', muscleGroup: 'Biceps', targetSets: 3, targetReps: 10, restTime: 60 },
      { name: 'Hammer Curls', muscleGroup: 'Biceps', targetSets: 3, targetReps: 12, restTime: 60 },
    ],
  },
  {
    id: 'intermediate-legs',
    name: 'Leg Day',
    description: 'Complete lower body workout',
    fitnessLevel: ['intermediate', 'advanced'],
    exercises: [
      { name: 'Barbell Squats', muscleGroup: 'Legs', targetSets: 4, targetReps: 8, restTime: 120 },
      { name: 'Romanian Deadlifts', muscleGroup: 'Legs', targetSets: 4, targetReps: 10, restTime: 90 },
      { name: 'Leg Press', muscleGroup: 'Legs', targetSets: 3, targetReps: 12, restTime: 90 },
      { name: 'Leg Curls', muscleGroup: 'Legs', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Calf Raises', muscleGroup: 'Legs', targetSets: 4, targetReps: 15, restTime: 60 },
    ],
  },

  // ADVANCED TEMPLATES
  {
    id: 'advanced-upper',
    name: 'Upper Body Power',
    description: 'Advanced upper body strength workout',
    fitnessLevel: ['advanced'],
    exercises: [
      { name: 'Barbell Bench Press', muscleGroup: 'Chest', targetSets: 5, targetReps: 5, restTime: 180 },
      { name: 'Weighted Pull-ups', muscleGroup: 'Back', targetSets: 5, targetReps: 5, restTime: 180 },
      { name: 'Overhead Press', muscleGroup: 'Shoulders', targetSets: 4, targetReps: 6, restTime: 120 },
      { name: 'Barbell Rows', muscleGroup: 'Back', targetSets: 4, targetReps: 6, restTime: 120 },
      { name: 'Close Grip Bench Press', muscleGroup: 'Triceps', targetSets: 3, targetReps: 8, restTime: 90 },
      { name: 'Barbell Curls', muscleGroup: 'Biceps', targetSets: 3, targetReps: 8, restTime: 90 },
    ],
  },
  {
    id: 'advanced-lower',
    name: 'Lower Body Power',
    description: 'Advanced leg strength workout',
    fitnessLevel: ['advanced'],
    exercises: [
      { name: 'Barbell Squats', muscleGroup: 'Legs', targetSets: 5, targetReps: 5, restTime: 180 },
      { name: 'Deadlifts', muscleGroup: 'Legs', targetSets: 5, targetReps: 5, restTime: 180 },
      { name: 'Front Squats', muscleGroup: 'Legs', targetSets: 4, targetReps: 6, restTime: 120 },
      { name: 'Bulgarian Split Squats', muscleGroup: 'Legs', targetSets: 3, targetReps: 8, restTime: 90 },
      { name: 'Leg Curls', muscleGroup: 'Legs', targetSets: 3, targetReps: 10, restTime: 75 },
      { name: 'Standing Calf Raises', muscleGroup: 'Legs', targetSets: 4, targetReps: 12, restTime: 60 },
    ],
  },

  // BODYWEIGHT ONLY
  {
    id: 'bodyweight-home',
    name: 'Bodyweight Home Workout',
    description: 'No equipment needed - perfect for home training',
    fitnessLevel: ['beginner', 'intermediate'],
    exercises: [
      { name: 'Push-ups', muscleGroup: 'Chest', targetSets: 4, targetReps: 15, restTime: 60 },
      { name: 'Bodyweight Squats', muscleGroup: 'Legs', targetSets: 4, targetReps: 20, restTime: 60 },
      { name: 'Pike Push-ups', muscleGroup: 'Shoulders', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Lunges', muscleGroup: 'Legs', targetSets: 3, targetReps: 12, restTime: 60 },
      { name: 'Plank', muscleGroup: 'Core', targetSets: 3, targetReps: 45, restTime: 45 },
      { name: 'Mountain Climbers', muscleGroup: 'Core', targetSets: 3, targetReps: 20, restTime: 45 },
    ],
  },
];
