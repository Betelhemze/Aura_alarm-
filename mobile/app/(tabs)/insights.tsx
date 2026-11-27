import React, { useState } from 'react';
import { Alert, Modal, View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { BarChart2, Moon, Activity, CheckCircle, Circle, Play, Award, Plus, Trash2 } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { GlassCard } from '../../src/components/GlassCard';
import { colors } from '../../src/theme/colors';

export default function InsightsScreen() {
  const router = useRouter();
  const { moodHistory, sleepData, profile, routineSteps, toggleRoutineStep, addRoutineStep, deleteRoutineStep } = useApp();
  const [addStepVisible, setAddStepVisible] = useState(false);
  const [stepTitle, setStepTitle] = useState('');
  const [stepMinutes, setStepMinutes] = useState('0');

  const handleAddRoutineStep = () => {
    const title = stepTitle.trim();
    const minutes = Number(stepMinutes);
    if (!title) {
      Alert.alert('Step name required', 'Enter a name for your routine step.');
      return;
    }
    if (!Number.isFinite(minutes) || minutes < 0) {
      Alert.alert('Invalid time', 'Enter zero or a positive number of minutes.');
      return;
    }

    addRoutineStep({
      stepOrder: routineSteps.length + 1,
      title,
      timeOffsetMinutes: minutes,
      icon: 'circle',
      completed: false,
    });
    setStepTitle('');
    setStepMinutes('0');
    setAddStepVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Insights & Routine</Text>
          <Text style={styles.subtitle}>Your routine and mood history are stored on this device.</Text>
        </View>

        {/* Morning Routine Card */}
        <GlassCard glow style={styles.routineCard}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Award color={colors.accentCyan} size={20} />
              <Text style={styles.sectionTitle}>Morning Routine Guide</Text>
            </View>
            <View style={styles.routineActions}>
              {routineSteps.length > 0 ? (
                <TouchableOpacity
                  style={styles.openRoutineBtn}
                  onPress={() => router.push('/(modals)/routine')}
                >
                  <Play color="#0B0F19" size={12} />
                  <Text style={styles.openRoutineText}>Start</Text>
                </TouchableOpacity>
              ) : null}
              <TouchableOpacity style={styles.addStepBtn} onPress={() => setAddStepVisible(true)}>
                <Plus color={colors.accentCyan} size={14} />
                <Text style={styles.addStepText}>Add Step</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.stepList}>
            {routineSteps.map((step) => (
              <View
                key={step.id}
                style={styles.stepRow}
              >
                <TouchableOpacity style={styles.stepToggle} onPress={() => toggleRoutineStep(step.id)}>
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
                <TouchableOpacity accessibilityLabel={`Delete ${step.title}`} onPress={() => deleteRoutineStep(step.id)}>
                  <Trash2 color={colors.textMuted} size={16} />
                </TouchableOpacity>
              </View>
            ))}
            {routineSteps.length === 0 ? (
              <Text style={styles.emptyText}>Add steps to create your personal morning routine.</Text>
            ) : null}
          </View>
        </GlassCard>

        {/* Sleep Integration Card */}
        <GlassCard style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Moon color={colors.accentPurple} size={20} />
              <Text style={styles.sectionTitle}>Sleep Analysis</Text>
            </View>
            {sleepData ? (
              <Text style={styles.sleepQualityBadge}>{sleepData.qualityPercentage}% Quality</Text>
            ) : null}
          </View>

          {sleepData ? (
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
          ) : (
            <Text style={styles.emptyText}>Sleep tracking is not connected. No sleep data is stored.</Text>
          )}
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
          {moodHistory.length === 0 ? (
            <Text style={styles.emptyText}>Record your mood on Home to start a personal history.</Text>
          ) : null}
        </GlassCard>

        <Modal visible={addStepVisible} transparent animationType="slide" onRequestClose={() => setAddStepVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add Routine Step</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Step name"
                placeholderTextColor={colors.textMuted}
                value={stepTitle}
                onChangeText={setStepTitle}
              />
              <TextInput
                style={styles.modalInput}
                placeholder="Minutes after waking"
                placeholderTextColor={colors.textMuted}
                keyboardType="number-pad"
                value={stepMinutes}
                onChangeText={setStepMinutes}
              />
              <View style={styles.modalActions}>
                <TouchableOpacity onPress={() => setAddStepVisible(false)}>
                  <Text style={styles.modalCancel}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.openRoutineBtn} onPress={handleAddRoutineStep}>
                  <Text style={styles.openRoutineText}>Save Step</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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
  routineActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addStepBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.accentCyan,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 3,
  },
  addStepText: {
    color: colors.accentCyan,
    fontSize: 11,
    fontWeight: '700',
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
    gap: 8,
  },
  stepToggle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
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
  emptyText: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: 20,
  },
  modalTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  modalInput: {
    color: colors.textPrimary,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 18,
    marginTop: 8,
  },
  modalCancel: {
    color: colors.textMuted,
    fontSize: 14,
  },
});
