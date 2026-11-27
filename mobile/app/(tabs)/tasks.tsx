import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, SafeAreaView, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckSquare, Plus, Trash2, CheckCircle2, Circle, Clock, Sparkles } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { GlassCard } from '../../src/components/GlassCard';
import { colors } from '../../src/theme/colors';

export default function TasksScreen() {
  const router = useRouter();
  const { tasks, addTask, toggleTask, deleteTask } = useApp();
  const [modalVisible, setModalVisible] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [category, setCategory] = useState('General');

  const handleCreateTask = () => {
    if (!title.trim()) return;
    addTask({
      title,
      description,
      dueDate: 'Today',
      dueTime,
      priority,
      category,
      completed: false,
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
            <Text style={styles.title}>Daily Tasks</Text>
            <Text style={styles.subtitle}>Prioritized by your AI morning companion</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.addBtn}
            onPress={() => setModalVisible(true)}
          >
            <Plus color="#0B0F19" size={20} />
            <Text style={styles.addBtnText}>Add Task</Text>
          </TouchableOpacity>
        </View>

        {/* AI Focus Suggestion Banner */}
        <GlassCard glow style={styles.aiAdviceBanner}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Sparkles color={colors.accentCyan} size={18} />
              <Text style={styles.aiAdviceTitle}>Ask AI Focus Priority</Text>
            </View>
            <TouchableOpacity
              style={styles.askAiBtn}
              onPress={() => router.push('/(modals)/companion')}
            >
              <Text style={styles.askAiBtnText}>Talk to Aura</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.aiAdviceSub}>
            {tasks.find(task => !task.completed)?.title
              ? `Your next task is ${tasks.find(task => !task.completed)?.title}. Ask Aura to help you plan it.`
              : 'Add a task and ask Aura to help you choose a manageable next step.'}
          </Text>
        </GlassCard>

        {/* Tasks List */}
        {tasks.map((task) => (
          <GlassCard key={task.id} style={styles.taskCard}>
            <View style={styles.taskRow}>
              <TouchableOpacity onPress={() => toggleTask(task.id)} style={styles.checkBtn}>
                {task.completed ? (
                  <CheckCircle2 color={colors.accentEmerald} size={24} />
                ) : (
                  <Circle color={colors.textMuted} size={24} />
                )}
              </TouchableOpacity>

              <View style={styles.taskContent}>
                <Text style={[styles.taskTitle, task.completed && styles.taskCompleted]}>
                  {task.title}
                </Text>
                {task.description ? (
                  <Text style={styles.taskDesc}>{task.description}</Text>
                ) : null}

                <View style={styles.taskMeta}>
                  <View style={styles.metaItem}>
                    <Clock color={colors.textMuted} size={12} />
                    <Text style={styles.metaText}>{task.dueTime || 'Today'}</Text>
                  </View>
                  <Text style={[
                    styles.priorityBadge,
                    task.priority === 'High' ? { color: colors.accentPink } : { color: colors.accentGold }
                  ]}>
                    {task.priority}
                  </Text>
                </View>
              </View>

              <TouchableOpacity onPress={() => deleteTask(task.id)}>
                <Trash2 color={colors.textMuted} size={16} />
              </TouchableOpacity>
            </View>
          </GlassCard>
        ))}
        {tasks.length === 0 ? (
          <GlassCard style={styles.taskCard}>
            <Text style={styles.taskDesc}>No tasks yet. Add a task to start planning your day.</Text>
          </GlassCard>
        ) : null}

        {/* Modal for Creating Task */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add New Task</Text>

              <Text style={styles.inputLabel}>Task Title</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter a task title"
                placeholderTextColor={colors.textMuted}
                value={title}
                onChangeText={setTitle}
              />

              <Text style={styles.inputLabel}>Due Time</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter a due time (optional)"
                placeholderTextColor={colors.textMuted}
                value={dueTime}
                onChangeText={setDueTime}
              />

              <View style={styles.modalBtnRow}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveBtn} onPress={handleCreateTask}>
                  <Text style={styles.saveBtnText}>Save Task</Text>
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
  aiAdviceBanner: {
    marginBottom: 14,
    backgroundColor: 'rgba(0, 242, 254, 0.05)',
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  aiAdviceTitle: {
    fontSize: 14,
    color: colors.accentCyan,
    fontWeight: '700',
  },
  askAiBtn: {
    backgroundColor: colors.accentCyan,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  askAiBtnText: {
    color: '#0B0F19',
    fontSize: 11,
    fontWeight: '700',
  },
  aiAdviceSub: {
    fontSize: 12,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  taskCard: {
    marginVertical: 6,
    padding: 14,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkBtn: {
    marginRight: 12,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  taskCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  taskDesc: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 6,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  priorityBadge: {
    fontSize: 11,
    fontWeight: '700',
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
