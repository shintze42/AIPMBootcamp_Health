# FitTracker - Personal Health & Fitness App

A comprehensive React Native mobile app for tracking workouts, monitoring progress, setting fitness goals, and getting personalized nutrition recommendations.

## Features

### Initial Assessment
- Multi-step onboarding flow to capture your fitness profile
- Personal information (age, gender, weight, height)
- Fitness level assessment (beginner, intermediate, advanced)
- Primary goal selection (lose weight, build muscle, increase strength, etc.)
- Lifestyle and activity level
- Equipment availability
- Injuries and limitations tracking

### Workout Tracking
- Pre-built workout templates customized to your fitness level
- Track exercises with sets, reps, and weight
- Real-time workout logging
- Workout history and completion tracking
- Templates for all fitness levels and equipment availability

### Progress Analytics
- Visual charts showing weekly workout activity
- Total workout statistics
- Volume tracking (total weight lifted)
- Workout streaks

### Goal Management
- Set custom fitness goals with target dates
- Track progress toward goals
- Goal completion tracking
- Visual progress indicators

### Personalized Nutrition
- Automatic calorie calculation based on your profile (BMR/TDEE)
- Customized macro targets (protein, carbs, fats)
- Hydration recommendations
- BMI tracking
- Nutrition tips and guidelines

### Profile Management
- View and edit your fitness profile
- Update metrics as you progress
- Automatic recalculation of nutrition needs

## Tech Stack

- **React Native (Expo)** - Cross-platform mobile development
- **TypeScript** - Type safety and better developer experience
- **React Navigation** - Navigation and routing
- **AsyncStorage** - Local data persistence
- **react-native-chart-kit** - Charts and data visualization

## Project Structure

```
FitTracker/
├── src/
│   ├── data/
│   │   └── workoutTemplates.ts    # Default workout templates
│   ├── screens/
│   │   ├── OnboardingScreen.tsx   # Multi-step assessment
│   │   ├── WorkoutsScreen.tsx     # Workout list and templates
│   │   ├── WorkoutDetailScreen.tsx # Active workout tracking
│   │   ├── ProgressScreen.tsx     # Analytics and charts
│   │   ├── GoalsScreen.tsx        # Goal management
│   │   ├── NutritionScreen.tsx    # Nutrition recommendations
│   │   └── ProfileScreen.tsx      # User profile
│   ├── services/
│   │   └── storage.ts             # AsyncStorage wrapper
│   ├── types/
│   │   └── index.ts               # TypeScript interfaces
│   └── utils/
│       └── calculations.ts        # BMR, TDEE, nutrition calculations
└── App.tsx                        # Main app with navigation
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for Mac) or Android Studio (for Android development)

### Installation

1. Navigate to the project directory:
```bash
cd FitTracker
```

2. Install dependencies (already done):
```bash
npm install
```

### Running the App

#### Start the development server:
```bash
npm start
```

#### Run on iOS Simulator (Mac only):
```bash
npm run ios
```

#### Run on Android Emulator:
```bash
npm run android
```

#### Run in web browser:
```bash
npm run web
```

## How to Use

1. **First Launch**: Complete the onboarding assessment to set up your profile
2. **Start a Workout**: Go to Workouts tab → "New Workout" → Select a template
3. **Track Your Sets**: Enter weight and reps, check off completed sets
4. **View Progress**: Check the Progress tab for charts and statistics
5. **Set Goals**: Create fitness goals in the Goals tab
6. **Check Nutrition**: View your personalized nutrition plan in the Nutrition tab
7. **Update Profile**: Modify your metrics in the Profile tab as you progress

## Workout Templates

The app includes pre-built templates for different fitness levels and goals:

- **Beginner**: Full body workouts (2 variations)
- **Intermediate**: Push/Pull/Legs split
- **Advanced**: Upper/Lower power splits
- **Bodyweight**: Home workouts requiring no equipment

## Nutrition Calculations

The app uses scientifically-backed formulas:

- **BMR**: Mifflin-St Jeor Equation
- **TDEE**: BMR × Activity Level Multiplier
- **Calorie Goals**:
  - Weight Loss: TDEE - 500 (≈0.5kg/week)
  - Muscle Gain: TDEE + 300
  - Maintenance: TDEE
- **Macros**: Customized based on your goal

## Data Storage

All data is stored locally on your device using AsyncStorage:
- Profile information
- Workout history
- Goals
- Templates

No internet connection required after initial setup!

## Future Enhancements

Potential features to add:
- Exercise videos and form guides
- Custom workout builder
- Meal logging and tracking
- Progress photos
- Social features and sharing
- Cloud sync across devices
- Wearable integration
- Custom exercise library

## License

This project is for personal use.
