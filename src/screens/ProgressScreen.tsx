import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { getWorkouts } from '../services/storage';
import { Workout } from '../types';

export default function ProgressScreen() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [weeklyStats, setWeeklyStats] = useState<{ labels: string[]; data: number[] }>({
    labels: [],
    data: [],
  });

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const loadedWorkouts = await getWorkouts();
    setWorkouts(loadedWorkouts);
    calculateWeeklyStats(loadedWorkouts);
  };

  const calculateWeeklyStats = (workouts: Workout[]) => {
    // Get last 7 days
    const days = 7;
    const labels: string[] = [];
    const data: number[] = [];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];

      const dayWorkouts = workouts.filter((w) => w.date.startsWith(dateStr));
      const completedWorkouts = dayWorkouts.filter((w) => w.completed);

      labels.push(date.toLocaleDateString('en-US', { weekday: 'short' }));
      data.push(completedWorkouts.length);
    }

    setWeeklyStats({ labels, data });
  };

  const completedWorkouts = workouts.filter((w) => w.completed);
  const totalVolume = completedWorkouts.reduce((sum, w) => {
    return sum + w.exercises.reduce((exSum, ex) => {
      return exSum + ex.sets.reduce((setSum, set) => setSum + set.weight * set.reps, 0);
    }, 0);
  }, 0);

  const thisWeekWorkouts = completedWorkouts.filter((w) => {
    const workoutDate = new Date(w.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return workoutDate >= weekAgo;
  }).length;

  const screenWidth = Dimensions.get('window').width;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Progress</Text>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{completedWorkouts.length}</Text>
          <Text style={styles.statLabel}>Total Workouts</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{thisWeekWorkouts}</Text>
          <Text style={styles.statLabel}>This Week</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{Math.round(totalVolume / 1000)}k</Text>
          <Text style={styles.statLabel}>Total Volume (kg)</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {completedWorkouts.length > 0
              ? Math.round(totalVolume / completedWorkouts.length / 100) / 10 + 'k'
              : '0'}
          </Text>
          <Text style={styles.statLabel}>Avg Volume</Text>
        </View>
      </View>

      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Weekly Activity</Text>
        {weeklyStats.data.length > 0 ? (
          <BarChart
            data={{
              labels: weeklyStats.labels,
              datasets: [{ data: weeklyStats.data }],
            }}
            width={screenWidth - 64}
            height={220}
            yAxisLabel=""
            yAxisSuffix=""
            chartConfig={{
              backgroundColor: '#fff',
              backgroundGradientFrom: '#fff',
              backgroundGradientTo: '#fff',
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForLabels: {
                fontSize: 12,
              },
            }}
            style={styles.chart}
          />
        ) : (
          <Text style={styles.noDataText}>Complete some workouts to see your progress!</Text>
        )}
      </View>

      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Workout Streak</Text>
        <View style={styles.streakContainer}>
          <Text style={styles.streakNumber}>{thisWeekWorkouts}</Text>
          <Text style={styles.streakLabel}>workouts this week</Text>
        </View>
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
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    margin: '1%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  chartCard: {
    backgroundColor: '#fff',
    padding: 20,
    margin: 16,
    marginTop: 8,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  noDataText: {
    textAlign: 'center',
    color: '#999',
    fontSize: 14,
    paddingVertical: 40,
  },
  streakContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  streakNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#34C759',
  },
  streakLabel: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
});
