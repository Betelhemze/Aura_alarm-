import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, SafeAreaView, Modal } from 'react-native';
import { Target, Plus, Trash2, CheckCircle, Calendar, Flag, Award } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { GlassCard } from '../../src/components/GlassCard';
import { colors } from '../../src/theme/colors';

export default function GoalsScreen() {
  const { goals, addGoal, updateGoal, deleteGoal } = useApp();
  const [modalVisible, setModalVisible] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Personal');
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  const handleCreateGoal = () => {
    if (!title.trim()) return;
    addGoal({
      title,
      description,
      category,
      deadline,
      priority,
      progress: 0,
      status: 'active',
    });
    setTitle('');
    setDescription('');
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Goals & Aspirations</Text>
            <Text style={styles.subtitle}>AI tailors your morning routines around these targets</Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.addBtn}
            onPress={() => setModalVisible(true)}
          >
            <Plus color="#0B0F19" size={20} />
            <Text style={styles.addBtnText}>New Goal</Text>
          </TouchableOpacity>
        </View>

        {/* Goals List */}
        {goals.map((goal) => (
          <GlassCard key={goal.id} style={styles.goalCard}>
            <View style={styles.goalHeader}>
              <View style={styles.categoryBadge}>
                <Target color={colors.accentCyan} size={14} />
                <Text style={styles.categoryText}>{goal.category}</Text>
              </View>

              <View style={styles.goalActions}>
                <Text style={[
                  styles.priorityText,
                  goal.priority === 'High' ? { color: colors.accentPink } : { color: colors.accentGold }
                ]}>
                  {goal.priority} Priority
                </Text>
                <TouchableOpacity onPress={() => deleteGoal(goal.id)}>
                  <Trash2 color={colors.textMuted} size={16} />
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.goalTitle}>{goal.title}</Text>
            {goal.description ? <Text style={styles.goalDesc}>{goal.description}</Text> : null}

            {/* Deadline */}
            <View style={styles.deadlineRow}>
              <Calendar color={colors.textMuted} size={14} />
              <Text style={styles.deadlineText}>Target: {goal.deadline}</Text>
            </View>

            {/* Progress Bar & Slider Controls */}
            <View style={styles.progressContainer}>
              <View style={styles.progressHeader}>
                <Text style={styles.progressLabel}>Progress</Text>
                <Text style={styles.progressPercent}>{goal.progress}%</Text>
              </View>
              <View style={styles.progressBarTrack}>
                <View style={[styles.progressBarFill, { width: `${goal.progress}%` }]} />
              </View>
            </View>

            {/* Quick Progress Buttons */}
            <View style={styles.quickStepRow}>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => updateGoal(goal.id, { progress: Math.max(0, goal.progress - 10) })}
              >
                <Text style={styles.stepBtnText}>-10%</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.stepBtn}
                onPress={() => updateGoal(goal.id, { progress: Math.min(100, goal.progress + 10) })}
              >
                <Text style={styles.stepBtnText}>+10%</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.stepBtn, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}
                onPress={() => updateGoal(goal.id, { progress: 100, status: 'completed' })}
              >
                <CheckCircle color={colors.accentEmerald} size={14} />
                <Text style={[styles.stepBtnText, { color: colors.accentEmerald }]}>Complete</Text>
              </TouchableOpacity>
            </View>
          </GlassCard>
        ))}
        {goals.length === 0 ? (
          <GlassCard style={styles.goalCard}>
            <Text style={styles.goalDesc}>No goals yet. Add a personal goal to shape your morning focus.</Text>
          </GlassCard>
        ) : null}

        {/* Modal for Creating Goal */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add New Goal</Text>

              <Text style={styles.inputLabel}>Goal Title</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter a goal title"
                placeholderTextColor={colors.textMuted}
                value={title}
                onChangeText={setTitle}
              />

              <Text style={styles.inputLabel}>Description</Text>
              <TextInput
                style={[styles.input, { height: 70 }]}
                placeholder="What does success look like?"
                placeholderTextColor={colors.textMuted}
                multiline
                value={description}
                onChangeText={setDescription}
              />

              <Text style={styles.inputLabel}>Target Deadline</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter a deadline (optional)"
                placeholderTextColor={colors.textMuted}
                value={deadline}
                onChangeText={setDeadline}
              />

              <View style={styles.modalBtnRow}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveBtn} onPress={handleCreateGoal}>
                  <Text style={styles.saveBtnText}>Save Goal</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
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
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentCyan,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  addBtnText: {
    color: '#0B0F19',
    fontWeight: '700',
    fontSize: 13,
  },
  goalCard: {
    marginBottom: 14,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 242, 254, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: colors.accentCyan,
    fontSize: 11,
    fontWeight: '700',
  },
  goalActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  priorityText: {
    fontSize: 11,
    fontWeight: '700',
  },
  goalTitle: {
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: '700',
    marginBottom: 4,
  },
  goalDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  deadlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  deadlineText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  progressContainer: {
    marginVertical: 8,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  progressPercent: {
    fontSize: 12,
    color: colors.accentCyan,
    fontWeight: '700',
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.accentCyan,
    borderRadius: 4,
  },
  quickStepRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  stepBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  stepBtnText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
  },
  modalTitle: {
    fontSize: 20,
    color: colors.textPrimary,
    fontWeight: '800',
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: colors.surfaceBorder,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    color: colors.textPrimary,
    fontSize: 14,
  },
  modalBtnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginTop: 20,
  },
  cancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  cancelBtnText: {
    color: colors.textMuted,
    fontSize: 14,
  },
  saveBtn: {
    backgroundColor: colors.accentCyan,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  saveBtnText: {
    color: '#0B0F19',
    fontWeight: '700',
    fontSize: 14,
  },
});
