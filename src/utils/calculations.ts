import { UserProfile, NutritionRecommendation, ActivityLevel, Gender } from '../types';

// Calculate Basal Metabolic Rate using Mifflin-St Jeor Equation
export const calculateBMR = (weight: number, height: number, age: number, gender: Gender): number => {
  // weight in kg, height in cm
  const baseBMR = 10 * weight + 6.25 * height - 5 * age;

  if (gender === 'male') {
    return baseBMR + 5;
  } else if (gender === 'female') {
    return baseBMR - 161;
  } else {
    // Use average for 'other'
    return baseBMR - 78;
  }
};

// Calculate Total Daily Energy Expenditure
export const calculateTDEE = (bmr: number, activityLevel: ActivityLevel): number => {
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };

  return bmr * multipliers[activityLevel];
};

// Calculate nutrition recommendations based on user profile
export const calculateNutrition = (profile: UserProfile): NutritionRecommendation => {
  const bmr = calculateBMR(profile.weight, profile.height, profile.age, profile.gender);
  const tdee = calculateTDEE(bmr, profile.activityLevel);

  let calories = tdee;

  // Adjust calories based on goal
  switch (profile.primaryGoal) {
    case 'lose_weight':
      calories = tdee - 500; // 500 calorie deficit for ~1 lb/week loss
      break;
    case 'build_muscle':
    case 'increase_strength':
      calories = tdee + 300; // 300 calorie surplus
      break;
    case 'improve_endurance':
    case 'general_fitness':
      calories = tdee; // Maintenance
      break;
  }

  // Calculate macros
  let proteinGrams: number;
  let fatGrams: number;
  let carbGrams: number;

  if (profile.primaryGoal === 'build_muscle' || profile.primaryGoal === 'increase_strength') {
    // Higher protein for muscle building (2g per kg bodyweight)
    proteinGrams = profile.weight * 2;
    fatGrams = (calories * 0.25) / 9; // 25% of calories from fat
    carbGrams = (calories - (proteinGrams * 4 + fatGrams * 9)) / 4;
  } else if (profile.primaryGoal === 'lose_weight') {
    // Higher protein to maintain muscle (1.8g per kg)
    proteinGrams = profile.weight * 1.8;
    fatGrams = (calories * 0.30) / 9; // 30% from fat
    carbGrams = (calories - (proteinGrams * 4 + fatGrams * 9)) / 4;
  } else {
    // Balanced macros
    proteinGrams = profile.weight * 1.6;
    fatGrams = (calories * 0.25) / 9;
    carbGrams = (calories - (proteinGrams * 4 + fatGrams * 9)) / 4;
  }

  // Water intake (ml): 35ml per kg bodyweight
  const waterIntake = profile.weight * 35;

  return {
    calories: Math.round(calories),
    protein: Math.round(proteinGrams),
    carbs: Math.round(carbGrams),
    fats: Math.round(fatGrams),
    waterIntake: Math.round(waterIntake),
  };
};

// Calculate BMI
export const calculateBMI = (weight: number, height: number): number => {
  // weight in kg, height in cm
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
};

// Get BMI category
export const getBMICategory = (bmi: number): string => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

// Calculate ideal weight range (based on BMI 18.5-25)
export const getIdealWeightRange = (height: number): { min: number; max: number } => {
  const heightInMeters = height / 100;
  return {
    min: Math.round(18.5 * heightInMeters * heightInMeters),
    max: Math.round(25 * heightInMeters * heightInMeters),
  };
};
