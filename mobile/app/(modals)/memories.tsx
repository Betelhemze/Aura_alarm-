import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Switch, SafeAreaView, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { Brain, Plus, Trash2, X, Edit2, ShieldAlert } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { GlassCard } from '../../src/components/GlassCard';
import { colors } from '../../src/theme/colors';

export default function MemoriesModal() {
  const router = useRouter();
  const { memories, addMemory, updateMemory, deleteMemory } = useApp();
  const [modalVisible, setModalVisible] = useState(false);

  const [memoryKey, setMemoryKey] = useState('');
  const [memoryValue, setMemoryValue] = useState('');
  const [category, setCategory] = useState<'Goal' | 'Preference' | 'Habit' | 'Context'>('Preference');

  const handleAddMemory = () => {
    if (!memoryKey.trim() || !memoryValue.trim()) return;
    addMemory(memoryKey, memoryValue, category);
    setMemoryKey('');
    setMemoryValue('');
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTitleBox}>
            <Brain color={colors.accentGold} size={20} />
            <Text style={styles.headerTitle}>Personal Memory Bank</Text>
          </View>

          <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
            <X color={colors.textPrimary} size={20} />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>
          Aura remembers non-sensitive facts you share to personalize morning briefings. You have full privacy control to edit or delete any item.
        </Text>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setModalVisible(true)}
        >
          <Plus color="#0B0F19" size={18} />
          <Text style={styles.addBtnText}>Add Memory</Text>
        </TouchableOpacity>

        {/* Memory Items List */}
        <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
          {memories.map((mem) => (
            <GlassCard key={mem.id} style={styles.memCard}>
              <View style={styles.memHeader}>
                <View style={styles.catBadge}>
                  <Text style={styles.catText}>{mem.category}</Text>
                </View>

                <View style={styles.rowAlign}>
                  <Switch
                    value={mem.enabled}
                    onValueChange={(val) => updateMemory(mem.id, { enabled: val })}
                    trackColor={{ false: '#334155', true: colors.accentGold }}
                  />
                  <TouchableOpacity onPress={() => deleteMemory(mem.id)} style={{ marginLeft: 8 }}>
                    <Trash2 color={colors.textMuted} size={16} />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.memKey}>{mem.memoryKey}</Text>
              <Text style={styles.memVal}>"{mem.memoryValue}"</Text>
              <Text style={styles.memDate}>Recorded on {mem.createdAt}</Text>
            </GlassCard>
          ))}
        </ScrollView>

        {/* Add Memory Modal */}
        <Modal visible={modalVisible} transparent animationType="slide">
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add Personal Memory</Text>

              <Text style={styles.inputLabel}>Memory Key / Topic</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g. Favorite Quote"
                placeholderTextColor={colors.textMuted}
                value={memoryKey}
                onChangeText={setMemoryKey}
              />

              <Text style={styles.inputLabel}>Detail / Fact</Text>
              <TextInput
                style={[styles.input, { height: 70 }]}
                placeholder='e.g. "Small progress is still progress."'
                placeholderTextColor={colors.textMuted}
                multiline
                value={memoryValue}
                onChangeText={setMemoryValue}
              />

              <View style={styles.modalBtnRow}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                  <Text style={styles.cancelBtnText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.saveBtn} onPress={handleAddMemory}>
                  <Text style={styles.saveBtnText}>Save Fact</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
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
    marginBottom: 8,
  },
  headerTitleBox: {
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
  subtitle: {
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 18,
    marginBottom: 12,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentGold,
    paddingVertical: 10,
    borderRadius: 16,
    gap: 6,
    marginBottom: 14,
  },
  addBtnText: {
    color: '#0B0F19',
    fontSize: 14,
    fontWeight: '700',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  memCard: {
    marginBottom: 10,
  },
  memHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  catBadge: {
    backgroundColor: 'rgba(255, 184, 0, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  catText: {
    color: colors.accentGold,
    fontSize: 10,
    fontWeight: '700',
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memKey: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  memVal: {
    fontSize: 13,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 2,
  },
  memDate: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 6,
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
    backgroundColor: colors.accentGold,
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
