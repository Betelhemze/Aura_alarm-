import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { BarChart2, Moon, Activity, Flame, CheckCircle, Circle, Play, Award } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { GlassCard } from '../../src/components/GlassCard';
import { colors } from '../../src/theme/colors';

export default function InsightsScreen() {
  const router = useRouter();
  const { moodHistory, sleepData, profile, routineSteps, toggleRoutineStep } = useApp();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Insights & Routine</Text>
          <Text style={styles.subtitle}>Tracking wellness, sleep & morning consistency</Text>
        </View>

        {/* Morning Routine Card */}
        <GlassCard glow style={styles.routineCard}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Award color={colors.accentCyan} size={20} />
              <Text style={styles.sectionTitle}>Morning Routine Guide</Text>
            </View>
            <TouchableOpacity
              style={styles.openRoutineBtn}
              onPress={() => router.push('/(modals)/routine')}
            >
              <Play color="#0B0F19" size={12} />
              <Text style={styles.openRoutineText}>Start Guided</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.stepList}>
            {routineSteps.map((step) => (
              <TouchableOpacity
                key={step.id}
                style={styles.stepRow}
                onPress={() => toggleRoutineStep(step.id)}
              >
                {step.completed ? (
                  <CheckCircle color={colors.accentEmerald} size={20} />
                ) : (
                  <Circle color={colors.textMuted} size={20} />
                )}
                <Text style={[styles.stepTitle, step.completed && styles.stepCompleted]}>
                  {step.title}
                </Text>
                <Text style={styles.stepTime}>+{step.timeOffsetMinutes}m</Text>
              </TouchableOpacity>
            ))}
          </View>
        </GlassCard>

        {/* Sleep Integration Card */}
        <GlassCard style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Moon color={colors.accentPurple} size={20} />
              <Text style={styles.sectionTitle}>Sleep Analysis</Text>
            </View>
            <Text style={styles.sleepQualityBadge}>{sleepData.qualityPercentage}% Quality</Text>
          </View>

          <View style={styles.sleepMetrics}>
            <View style={styles.sleepMetricBox}>
              <Text style={styles.sleepVal}>{sleepData.durationHours}h</Text>
              <Text style={styles.sleepLbl}>Total Sleep</Text>
            </View>
            <View style={styles.sleepMetricBox}>
              <Text style={styles.sleepVal}>{sleepData.deepSleepHours}h</Text>
              <Text style={styles.sleepLbl}>Deep Sleep</Text>
            </View>
            <View style={styles.sleepMetricBox}>
              <Text style={styles.sleepVal}>{sleepData.lightSleepHours}h</Text>
              <Text style={styles.sleepLbl}>Light Sleep</Text>
            </View>
          </View>
        </GlassCard>

        {/* Mood Trend Visualization */}
        <GlassCard style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Activity color={colors.accentGold} size={20} />
              <Text style={styles.sectionTitle}>Mood History</Text>
            </View>
            <Text style={styles.streakText}>🔥 {profile.streakDays} Day Streak</Text>
          </View>

          <View style={styles.moodTrendRow}>
            {moodHistory.slice(0, 5).reverse().map((item, idx) => (
              <View key={item.id} style={styles.moodBarBox}>
                <Text style={styles.moodEmoji}>
                  {item.mood === 'Great' ? '🤩' : item.mood === 'Good' ? '😊' : item.mood === 'Tired' ? '😴' : '😐'}
                </Text>
                <View style={[
                  styles.moodBar,
                  item.mood === 'Great' ? { height: 60, backgroundColor: colors.accentCyan } :
                  item.mood === 'Good' ? { height: 45, backgroundColor: colors.accentEmerald } :
                  { height: 30, backgroundColor: colors.accentGold }
                ]} />
                <Text style={styles.moodDate}>{item.date.split('-')[2]}</Text>
              </View>
            ))}
          </View>
        </GlassCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: 16,
    paddingBottom: 30,
  },
  header: {
    marginBottom: 16,
    marginTop: 8,
  },
  title: {
    fontSize: 24,
    color: colors.textPrimary,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  routineCard: {
    marginBottom: 14,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  openRoutineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentCyan,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 4,
  },
  openRoutineText: {
    color: '#0B0F19',
    fontSize: 11,
    fontWeight: '700',
  },
  stepList: {
    gap: 10,
    marginTop: 4,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 10,
    borderRadius: 12,
  },
  stepTitle: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    marginLeft: 10,
  },
  stepCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  stepTime: {
    fontSize: 11,
    color: colors.textMuted,
  },
  card: {
    marginBottom: 14,
  },
  sleepQualityBadge: {
    color: colors.accentPurple,
    fontWeight: '700',
    fontSize: 12,
    backgroundColor: 'rgba(118, 75, 162, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  sleepMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  sleepMetricBox: {
    alignItems: 'center',
  },
  sleepVal: {
    fontSize: 20,
    color: colors.textPrimary,
    fontWeight: '800',
  },
  sleepLbl: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  streakText: {
    fontSize: 12,
    color: colors.accentGold,
    fontWeight: '700',
  },
  moodTrendRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 110,
    marginTop: 12,
    paddingTop: 10,
  },
  moodBarBox: {
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 16,
    marginBottom: 6,
  },
  moodBar: {
    width: 24,
    borderRadius: 6,
  },
  moodDate: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 6,
  },
});
