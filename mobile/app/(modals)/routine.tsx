import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Play, CheckCircle2, Circle, X, Award, ChevronRight } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { GlassCard } from '../../src/components/GlassCard';
import { colors } from '../../src/theme/colors';
import { VoiceEngine } from '../../src/services/voiceEngine';

export default function RoutineModal() {
  const router = useRouter();
  const { routineSteps, toggleRoutineStep } = useApp();
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const currentStep = routineSteps[activeStepIdx] || routineSteps[0];

  const handleCompleteActiveStep = () => {
    if (currentStep) {
      toggleRoutineStep(currentStep.id);
      VoiceEngine.speak(`Great job! Next step: ${routineSteps[activeStepIdx + 1]?.title || 'You completed your morning routine!'}`);
      if (activeStepIdx < routineSteps.length - 1) {
        setActiveStepIdx(activeStepIdx + 1);
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.rowAlign}>
            <Award color={colors.accentCyan} size={20} />
            <Text style={styles.headerTitle}>Guided Morning Routine</Text>
          </View>
          <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
            <X color={colors.textPrimary} size={20} />
          </TouchableOpacity>
        </View>

        {/* Active Step Hero Card */}
        {currentStep ? (
          <GlassCard glow style={styles.activeStepCard}>
            <Text style={styles.stepBadge}>CURRENT STEP {activeStepIdx + 1} OF {routineSteps.length}</Text>
            <Text style={styles.stepTitle}>{currentStep.title}</Text>
            <Text style={styles.stepSub}>Est. time: +{currentStep.timeOffsetMinutes} minutes after wake up</Text>

            <TouchableOpacity
              style={styles.completeBtn}
              onPress={handleCompleteActiveStep}
            >
              <CheckCircle2 color="#0B0F19" size={20} />
              <Text style={styles.completeBtnText}>Mark Step Done</Text>
            </TouchableOpacity>
          </GlassCard>
        ) : (
          <GlassCard style={styles.activeStepCard}>
            <Text style={styles.stepTitle}>Your routine is empty</Text>
            <Text style={styles.stepSub}>Add personal routine steps from Insights to use guided mode.</Text>
          </GlassCard>
        )}

        {/* All Routine Steps */}
        <Text style={styles.sectionTitle}>Full Routine Outline</Text>
        <ScrollView style={styles.list} contentContainerStyle={{ paddingBottom: 20 }}>
          {routineSteps.map((step, idx) => (
            <TouchableOpacity
              key={step.id}
              style={[
                styles.stepItem,
                idx === activeStepIdx && styles.stepItemActive,
              ]}
              onPress={() => setActiveStepIdx(idx)}
            >
              {step.completed ? (
                <CheckCircle2 color={colors.accentEmerald} size={22} />
              ) : (
                <Circle color={colors.textMuted} size={22} />
              )}
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[styles.stepItemTitle, step.completed && styles.completedText]}>
                  {step.title}
                </Text>
                <Text style={styles.stepItemTime}>+{step.timeOffsetMinutes} min</Text>
              </View>
              {idx === activeStepIdx ? (
                <ChevronRight color={colors.accentCyan} size={20} />
              ) : null}
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: '800',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeStepCard: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 20,
  },
  stepBadge: {
    fontSize: 11,
    color: colors.accentCyan,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
  },
  stepTitle: {
    fontSize: 22,
    color: colors.textPrimary,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 4,
  },
  stepSub: {
    fontSize: 13,
    color: colors.textMuted,
    marginBottom: 20,
  },
  completeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentCyan,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  completeBtnText: {
    color: '#0B0F19',
    fontSize: 15,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '700',
    marginBottom: 10,
  },
  list: {
    flex: 1,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 14,
    borderRadius: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
  },
  stepItemActive: {
    borderColor: colors.accentCyan,
    backgroundColor: 'rgba(0, 242, 254, 0.08)',
  },
  stepItemTitle: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  stepItemTime: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
});
