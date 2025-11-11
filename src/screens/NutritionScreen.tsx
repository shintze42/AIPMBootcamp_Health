import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { getProfile } from '../services/storage';
import { UserProfile, NutritionRecommendation } from '../types';
import { calculateNutrition, calculateBMI, getBMICategory } from '../utils/calculations';

export default function NutritionScreen() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [nutrition, setNutrition] = useState<NutritionRecommendation | null>(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const loadedProfile = await getProfile();
    if (loadedProfile) {
      setProfile(loadedProfile);
      const nutritionRecs = calculateNutrition(loadedProfile);
      setNutrition(nutritionRecs);
    }
  };

  if (!profile || !nutrition) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Nutrition</Text>
        <Text style={styles.emptyText}>Loading...</Text>
      </View>
    );
  }

  const bmi = calculateBMI(profile.weight, profile.height);
  const bmiCategory = getBMICategory(bmi);

  const goalDescriptions: Record<string, string> = {
    lose_weight: 'You\'re in a 500 calorie deficit to lose approximately 0.5kg per week',
    build_muscle: 'You\'re in a 300 calorie surplus to support muscle growth',
    increase_strength: 'You\'re in a 300 calorie surplus to support strength gains',
    improve_endurance: 'You\'re eating at maintenance to support endurance training',
    general_fitness: 'You\'re eating at maintenance to maintain your current weight',
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Nutrition Plan</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your Goal: {profile.primaryGoal.replace('_', ' ')}</Text>
        <Text style={styles.cardDescription}>{goalDescriptions[profile.primaryGoal]}</Text>
      </View>

      <View style={styles.macroCard}>
        <Text style={styles.macroTitle}>Daily Targets</Text>

        <View style={styles.calorieContainer}>
          <Text style={styles.calorieNumber}>{nutrition.calories}</Text>
          <Text style={styles.calorieLabel}>calories/day</Text>
        </View>

        <View style={styles.macrosGrid}>
          <View style={styles.macroItem}>
            <Text style={styles.macroNumber}>{nutrition.protein}g</Text>
            <Text style={styles.macroLabel}>Protein</Text>
            <Text style={styles.macroCalories}>{nutrition.protein * 4} cal</Text>
          </View>

          <View style={styles.macroItem}>
            <Text style={styles.macroNumber}>{nutrition.carbs}g</Text>
            <Text style={styles.macroLabel}>Carbs</Text>
            <Text style={styles.macroCalories}>{nutrition.carbs * 4} cal</Text>
          </View>

          <View style={styles.macroItem}>
            <Text style={styles.macroNumber}>{nutrition.fats}g</Text>
            <Text style={styles.macroLabel}>Fats</Text>
            <Text style={styles.macroCalories}>{nutrition.fats * 9} cal</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Hydration</Text>
        <View style={styles.waterContainer}>
          <Text style={styles.waterNumber}>{(nutrition.waterIntake / 1000).toFixed(1)}L</Text>
          <Text style={styles.waterLabel}>water per day</Text>
        </View>
        <Text style={styles.cardDescription}>
          About {Math.round(nutrition.waterIntake / 250)} glasses (250ml each)
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your Metrics</Text>
        <View style={styles.metricsRow}>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>BMI</Text>
            <Text style={styles.metricValue}>{bmi.toFixed(1)}</Text>
            <Text style={styles.metricCategory}>{bmiCategory}</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>BMR</Text>
            <Text style={styles.metricValue}>{Math.round(profile.bmr || 0)}</Text>
            <Text style={styles.metricCategory}>cal/day</Text>
          </View>
          <View style={styles.metric}>
            <Text style={styles.metricLabel}>TDEE</Text>
            <Text style={styles.metricValue}>{Math.round(profile.tdee || 0)}</Text>
            <Text style={styles.metricCategory}>cal/day</Text>
          </View>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Nutrition Tips</Text>
        <Text style={styles.tip}>• Eat protein with every meal to support muscle recovery</Text>
        <Text style={styles.tip}>• Prioritize whole foods over processed options</Text>
        <Text style={styles.tip}>• Time carbs around your workouts for energy</Text>
        <Text style={styles.tip}>• Include healthy fats for hormone production</Text>
        <Text style={styles.tip}>• Stay hydrated throughout the day, especially during workouts</Text>
        <Text style={styles.tip}>• Get enough sleep (7-9 hours) for recovery</Text>
      </View>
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
  card: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 16,
    marginBottom: 0,
    marginTop: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  macroCard: {
    backgroundColor: '#007AFF',
    padding: 20,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  macroTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  calorieContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  calorieNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  calorieLabel: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  macrosGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  macroLabel: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
  },
  macroCalories: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.7,
    marginTop: 2,
  },
  waterContainer: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  waterNumber: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  waterLabel: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  metric: {
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  metricCategory: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  tip: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 40,
  },
});
