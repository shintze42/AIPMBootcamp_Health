import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { UserProfile, FitnessLevel, Gender, ActivityLevel, FitnessGoal, Equipment } from '../types';
import { saveProfile } from '../services/storage';
import { calculateBMR, calculateTDEE } from '../utils/calculations';
import { defaultWorkoutTemplates } from '../data/workoutTemplates';
import { saveTemplates } from '../services/storage';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    hasCompletedOnboarding: false,
  });

  const updateFormData = (data: Partial<UserProfile>) => {
    setFormData({ ...formData, ...data });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const completeOnboarding = async () => {
    const profile: UserProfile = {
      age: formData.age!,
      gender: formData.gender!,
      weight: formData.weight!,
      height: formData.height!,
      fitnessLevel: formData.fitnessLevel!,
      primaryGoal: formData.primaryGoal!,
      activityLevel: formData.activityLevel!,
      workoutDaysPerWeek: formData.workoutDaysPerWeek!,
      workoutDuration: formData.workoutDuration!,
      availableEquipment: formData.availableEquipment || [],
      injuries: formData.injuries,
      exercisePreferences: formData.exercisePreferences,
      hasCompletedOnboarding: true,
      onboardingDate: new Date().toISOString(),
    };

    // Calculate BMR and TDEE
    profile.bmr = calculateBMR(profile.weight, profile.height, profile.age, profile.gender);
    profile.tdee = calculateTDEE(profile.bmr, profile.activityLevel);

    await saveProfile(profile);

    // Initialize workout templates
    await saveTemplates(defaultWorkoutTemplates);

    onComplete();
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return <WelcomeStep onNext={nextStep} />;
      case 1:
        return <PersonalInfoStep formData={formData} updateFormData={updateFormData} onNext={nextStep} />;
      case 2:
        return <FitnessLevelStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onBack={prevStep} />;
      case 3:
        return <GoalStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onBack={prevStep} />;
      case 4:
        return <LifestyleStep formData={formData} updateFormData={updateFormData} onNext={nextStep} onBack={prevStep} />;
      case 5:
        return <EquipmentStep formData={formData} updateFormData={updateFormData} onNext={completeOnboarding} onBack={prevStep} />;
      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {renderStep()}
    </KeyboardAvoidingView>
  );
}

// Step 0: Welcome
function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>Welcome to FitTracker!</Text>
      <Text style={styles.subtitle}>
        Let's personalize your fitness journey with a quick assessment
      </Text>
      <Text style={styles.description}>
        We'll ask a few questions about your current fitness level, goals, and preferences to create a customized workout plan and nutrition recommendations just for you.
      </Text>
      <Text style={styles.description}>This will take about 2 minutes.</Text>
      <TouchableOpacity style={styles.primaryButton} onPress={onNext}>
        <Text style={styles.primaryButtonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

// Step 1: Personal Info
function PersonalInfoStep({ formData, updateFormData, onNext }: any) {
  const [age, setAge] = useState(formData.age?.toString() || '');
  const [weight, setWeight] = useState(formData.weight?.toString() || '');
  const [height, setHeight] = useState(formData.height?.toString() || '');
  const [gender, setGender] = useState<Gender | undefined>(formData.gender);

  const handleNext = () => {
    if (age && weight && height && gender) {
      updateFormData({
        age: parseInt(age),
        weight: parseFloat(weight),
        height: parseFloat(height),
        gender,
      });
      onNext();
    }
  };

  return (
    <ScrollView style={styles.stepContainer}>
      <Text style={styles.title}>Personal Information</Text>
      <Text style={styles.subtitle}>This helps us calculate your nutritional needs</Text>

      <Text style={styles.label}>Gender</Text>
      <View style={styles.optionsRow}>
        <TouchableOpacity
          style={[styles.option, gender === 'male' && styles.optionSelected]}
          onPress={() => setGender('male')}
        >
          <Text style={[styles.optionText, gender === 'male' && styles.optionTextSelected]}>Male</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.option, gender === 'female' && styles.optionSelected]}
          onPress={() => setGender('female')}
        >
          <Text style={[styles.optionText, gender === 'female' && styles.optionTextSelected]}>Female</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.option, gender === 'other' && styles.optionSelected]}
          onPress={() => setGender('other')}
        >
          <Text style={[styles.optionText, gender === 'other' && styles.optionTextSelected]}>Other</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Age</Text>
      <TextInput
        style={styles.input}
        value={age}
        onChangeText={setAge}
        keyboardType="number-pad"
        placeholder="e.g., 25"
      />

      <Text style={styles.label}>Weight (kg)</Text>
      <TextInput
        style={styles.input}
        value={weight}
        onChangeText={setWeight}
        keyboardType="decimal-pad"
        placeholder="e.g., 70"
      />

      <Text style={styles.label}>Height (cm)</Text>
      <TextInput
        style={styles.input}
        value={height}
        onChangeText={setHeight}
        keyboardType="number-pad"
        placeholder="e.g., 175"
      />

      <TouchableOpacity
        style={[styles.primaryButton, !(age && weight && height && gender) && styles.buttonDisabled]}
        onPress={handleNext}
        disabled={!(age && weight && height && gender)}
      >
        <Text style={styles.primaryButtonText}>Continue</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Step 2: Fitness Level
function FitnessLevelStep({ formData, updateFormData, onNext, onBack }: any) {
  const [selected, setSelected] = useState<FitnessLevel | undefined>(formData.fitnessLevel);

  const handleNext = () => {
    if (selected) {
      updateFormData({ fitnessLevel: selected });
      onNext();
    }
  };

  return (
    <View style={styles.stepContainer}>
      <Text style={styles.title}>Fitness Level</Text>
      <Text style={styles.subtitle}>How would you describe your current fitness level?</Text>

      <TouchableOpacity
        style={[styles.card, selected === 'beginner' && styles.cardSelected]}
        onPress={() => setSelected('beginner')}
      >
        <Text style={styles.cardTitle}>Beginner</Text>
        <Text style={styles.cardDescription}>New to working out or returning after a long break</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, selected === 'intermediate' && styles.cardSelected]}
        onPress={() => setSelected('intermediate')}
      >
        <Text style={styles.cardTitle}>Intermediate</Text>
        <Text style={styles.cardDescription}>6+ months of consistent training experience</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, selected === 'advanced' && styles.cardSelected]}
        onPress={() => setSelected('advanced')}
      >
        <Text style={styles.cardTitle}>Advanced</Text>
        <Text style={styles.cardDescription}>2+ years of consistent training</Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={onBack}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, !selected && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!selected}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Step 3: Goal
function GoalStep({ formData, updateFormData, onNext, onBack }: any) {
  const [selected, setSelected] = useState<FitnessGoal | undefined>(formData.primaryGoal);

  const handleNext = () => {
    if (selected) {
      updateFormData({ primaryGoal: selected });
      onNext();
    }
  };

  return (
    <ScrollView style={styles.stepContainer}>
      <Text style={styles.title}>Primary Goal</Text>
      <Text style={styles.subtitle}>What's your main fitness goal?</Text>

      <TouchableOpacity
        style={[styles.card, selected === 'lose_weight' && styles.cardSelected]}
        onPress={() => setSelected('lose_weight')}
      >
        <Text style={styles.cardTitle}>Lose Weight</Text>
        <Text style={styles.cardDescription}>Reduce body fat and improve definition</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, selected === 'build_muscle' && styles.cardSelected]}
        onPress={() => setSelected('build_muscle')}
      >
        <Text style={styles.cardTitle}>Build Muscle</Text>
        <Text style={styles.cardDescription}>Increase muscle mass and size</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, selected === 'increase_strength' && styles.cardSelected]}
        onPress={() => setSelected('increase_strength')}
      >
        <Text style={styles.cardTitle}>Increase Strength</Text>
        <Text style={styles.cardDescription}>Get stronger and lift heavier weights</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, selected === 'improve_endurance' && styles.cardSelected]}
        onPress={() => setSelected('improve_endurance')}
      >
        <Text style={styles.cardTitle}>Improve Endurance</Text>
        <Text style={styles.cardDescription}>Build stamina and cardiovascular fitness</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, selected === 'general_fitness' && styles.cardSelected]}
        onPress={() => setSelected('general_fitness')}
      >
        <Text style={styles.cardTitle}>General Fitness</Text>
        <Text style={styles.cardDescription}>Stay active and maintain overall health</Text>
      </TouchableOpacity>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={onBack}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, !selected && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!selected}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Step 4: Lifestyle
function LifestyleStep({ formData, updateFormData, onNext, onBack }: any) {
  const [activityLevel, setActivityLevel] = useState<ActivityLevel | undefined>(formData.activityLevel);
  const [workoutDays, setWorkoutDays] = useState<number | undefined>(formData.workoutDaysPerWeek);
  const [duration, setDuration] = useState<number | undefined>(formData.workoutDuration);

  const handleNext = () => {
    if (activityLevel && workoutDays && duration) {
      updateFormData({
        activityLevel,
        workoutDaysPerWeek: workoutDays,
        workoutDuration: duration,
      });
      onNext();
    }
  };

  return (
    <ScrollView style={styles.stepContainer}>
      <Text style={styles.title}>Lifestyle</Text>
      <Text style={styles.subtitle}>Tell us about your daily activity</Text>

      <Text style={styles.label}>Activity Level</Text>
      <TouchableOpacity
        style={[styles.card, activityLevel === 'sedentary' && styles.cardSelected]}
        onPress={() => setActivityLevel('sedentary')}
      >
        <Text style={styles.cardTitle}>Sedentary</Text>
        <Text style={styles.cardDescription}>Little to no exercise, desk job</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, activityLevel === 'light' && styles.cardSelected]}
        onPress={() => setActivityLevel('light')}
      >
        <Text style={styles.cardTitle}>Lightly Active</Text>
        <Text style={styles.cardDescription}>Light exercise 1-3 days/week</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, activityLevel === 'moderate' && styles.cardSelected]}
        onPress={() => setActivityLevel('moderate')}
      >
        <Text style={styles.cardTitle}>Moderately Active</Text>
        <Text style={styles.cardDescription}>Moderate exercise 3-5 days/week</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, activityLevel === 'active' && styles.cardSelected]}
        onPress={() => setActivityLevel('active')}
      >
        <Text style={styles.cardTitle}>Active</Text>
        <Text style={styles.cardDescription}>Hard exercise 6-7 days/week</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, activityLevel === 'very_active' && styles.cardSelected]}
        onPress={() => setActivityLevel('very_active')}
      >
        <Text style={styles.cardTitle}>Very Active</Text>
        <Text style={styles.cardDescription}>Physical job + hard exercise daily</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Workout Days Per Week</Text>
      <View style={styles.optionsRow}>
        {[3, 4, 5, 6, 7].map((days) => (
          <TouchableOpacity
            key={days}
            style={[styles.smallOption, workoutDays === days && styles.optionSelected]}
            onPress={() => setWorkoutDays(days)}
          >
            <Text style={[styles.optionText, workoutDays === days && styles.optionTextSelected]}>{days}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Workout Duration (minutes)</Text>
      <View style={styles.optionsRow}>
        {[30, 45, 60, 90].map((min) => (
          <TouchableOpacity
            key={min}
            style={[styles.option, duration === min && styles.optionSelected]}
            onPress={() => setDuration(min)}
          >
            <Text style={[styles.optionText, duration === min && styles.optionTextSelected]}>{min}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={onBack}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, !(activityLevel && workoutDays && duration) && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={!(activityLevel && workoutDays && duration)}
        >
          <Text style={styles.primaryButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Step 5: Equipment
function EquipmentStep({ formData, updateFormData, onNext, onBack }: any) {
  const [equipment, setEquipment] = useState<Equipment[]>(formData.availableEquipment || []);
  const [injuries, setInjuries] = useState(formData.injuries || '');

  const toggleEquipment = (item: Equipment) => {
    if (equipment.includes(item)) {
      setEquipment(equipment.filter((e) => e !== item));
    } else {
      setEquipment([...equipment, item]);
    }
  };

  const handleNext = () => {
    updateFormData({
      availableEquipment: equipment,
      injuries: injuries || undefined,
    });
    onNext();
  };

  return (
    <ScrollView style={styles.stepContainer}>
      <Text style={styles.title}>Equipment & Limitations</Text>
      <Text style={styles.subtitle}>What equipment do you have access to? (Select all that apply)</Text>

      <TouchableOpacity
        style={[styles.card, equipment.includes('full_gym') && styles.cardSelected]}
        onPress={() => toggleEquipment('full_gym')}
      >
        <Text style={styles.cardTitle}>Full Gym</Text>
        <Text style={styles.cardDescription}>Access to commercial gym with all equipment</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, equipment.includes('home_gym') && styles.cardSelected]}
        onPress={() => toggleEquipment('home_gym')}
      >
        <Text style={styles.cardTitle}>Home Gym</Text>
        <Text style={styles.cardDescription}>Weights, bench, rack, etc. at home</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, equipment.includes('minimal') && styles.cardSelected]}
        onPress={() => toggleEquipment('minimal')}
      >
        <Text style={styles.cardTitle}>Minimal Equipment</Text>
        <Text style={styles.cardDescription}>Dumbbells, resistance bands, etc.</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, equipment.includes('bodyweight') && styles.cardSelected]}
        onPress={() => toggleEquipment('bodyweight')}
      >
        <Text style={styles.cardTitle}>Bodyweight Only</Text>
        <Text style={styles.cardDescription}>No equipment needed</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Injuries or Limitations (Optional)</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={injuries}
        onChangeText={setInjuries}
        placeholder="e.g., knee injury, lower back pain"
        multiline
        numberOfLines={3}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.secondaryButton} onPress={onBack}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, equipment.length === 0 && styles.buttonDisabled]}
          onPress={handleNext}
          disabled={equipment.length === 0}
        >
          <Text style={styles.primaryButtonText}>Complete</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  stepContainer: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  description: {
    fontSize: 16,
    color: '#333',
    marginBottom: 15,
    lineHeight: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    marginTop: 20,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  option: {
    flex: 1,
    minWidth: 70,
    padding: 12,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  smallOption: {
    padding: 12,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  optionSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  optionTextSelected: {
    color: '#fff',
  },
  card: {
    padding: 16,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  cardSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f7ff',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 10,
  },
  secondaryButtonText: {
    color: '#333',
    fontSize: 18,
    fontWeight: '600',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 30,
  },
});
