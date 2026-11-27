import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Settings, User, Bell, Brain, Sliders, Shield, Trash2, Plus, Volume2, Mic, Sun, Moon } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { GlassCard } from '../../src/components/GlassCard';
import { colors } from '../../src/theme/colors';
import { MotivationStyle, VoicePersona, SoundscapeType } from '../../src/types';

export default function SettingsScreen() {
  const router = useRouter();
  const { profile, updateProfile, alarms, toggleAlarm, memories, resetUserData, themeMode, toggleTheme } = useApp();

  const stylesList: MotivationStyle[] = ['Gentle', 'Balanced', 'Direct', 'Energetic'];

  const confirmReset = () => {
    Alert.alert(
      'Clear local data?',
      'This permanently removes your profile, goals, tasks, and preferences from this device and returns you to onboarding.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear data', style: 'destructive', onPress: resetUserData },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Settings & Companion</Text>
          <Text style={styles.subtitle}>Configure AI personality, alarms & theme</Text>
        </View>

        {/* Theme Mode Toggle */}
        <GlassCard style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              {themeMode === 'dark' ? (
                <Moon color={colors.accentPurple} size={20} />
              ) : (
                <Sun color={colors.accentGold} size={20} />
              )}
              <View>
                <Text style={styles.sectionTitle}>App Appearance</Text>
                <Text style={styles.subText}>
                  Currently active: {themeMode === 'dark' ? '🌙 Dark Glassmorphism' : '☀️ Soft Light Mode'}
                </Text>
              </View>
            </View>

            <View style={styles.stylePickerRow}>
              <TouchableOpacity
                style={[styles.styleChip, themeMode === 'dark' && styles.styleChipSelected]}
                onPress={() => updateProfile({ themeMode: 'dark' })}
              >
                <Text style={[styles.styleChipText, themeMode === 'dark' && styles.styleChipTextSelected]}>
                  🌙 Dark
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.styleChip, themeMode === 'light' && styles.styleChipSelected]}
                onPress={() => updateProfile({ themeMode: 'light' })}
              >
                <Text style={[styles.styleChipText, themeMode === 'light' && styles.styleChipTextSelected]}>
                  ☀️ Light
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </GlassCard>

        {/* Profile Info */}
        <GlassCard style={styles.card}>
          <View style={styles.rowAlign}>
            <User color={colors.accentCyan} size={20} />
            <Text style={styles.sectionTitle}>User Profile</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Name</Text>
            <Text style={styles.infoValue}>{profile.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Wake Up Time</Text>
            <Text style={styles.infoValue}>{profile.wakeUpTime}</Text>
          </View>
        </GlassCard>

        {/* AI Voice Gender & Persona */}
        <GlassCard glow style={styles.card}>
          <View style={styles.rowAlign}>
            <Mic color={colors.accentCyan} size={20} />
            <Text style={styles.sectionTitle}>Voice Persona & Gender</Text>
          </View>
          <Text style={styles.subText}>Choose the companion voice for your morning wake up:</Text>

          <View style={styles.stylePickerRow}>
            {[
              { id: 'female', label: '👩 Aura (Gentle Female)' },
              { id: 'male', label: '👨 Atlas (Grounded Male)' },
              { id: 'serene', label: '🧘 Serene (Calm & Soft)' },
            ].map((persona) => {
              const selected = (profile.voicePersona || 'female') === persona.id;
              return (
                <TouchableOpacity
                  key={persona.id}
                  style={[styles.styleChip, selected && styles.styleChipSelected]}
                  onPress={() => updateProfile({ voicePersona: persona.id as VoicePersona })}
                >
                  <Text style={[styles.styleChipText, selected && styles.styleChipTextSelected]}>
                    {persona.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </GlassCard>

        {/* Calming Soundscapes */}
        <GlassCard style={styles.card}>
          <View style={styles.rowAlign}>
            <Volume2 color={colors.accentPink} size={20} />
            <Text style={styles.sectionTitle}>Calming Ambient Soundscape</Text>
          </View>
          <Text style={styles.subText}>Soothing background sound while conversing with AI:</Text>

          <View style={styles.stylePickerRow}>
            {[
              { id: 'rain', label: '🌧️ Gentle Rain' },
              { id: 'waves', label: '🌊 Ocean Waves' },
              { id: 'forest', label: '🌲 Forest Breeze' },
              { id: 'none', label: '🔇 Off' },
            ].map((sound) => {
              const selected = (profile.soundscape || 'rain') === sound.id;
              return (
                <TouchableOpacity
                  key={sound.id}
                  style={[styles.styleChip, selected && styles.styleChipSelected]}
                  onPress={() => updateProfile({ soundscape: sound.id as SoundscapeType })}
                >
                  <Text style={[styles.styleChipText, selected && styles.styleChipTextSelected]}>
                    {sound.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </GlassCard>

        {/* AI Personality Config */}
        <GlassCard style={styles.card}>
          <View style={styles.rowAlign}>
            <Sliders color={colors.accentPurple} size={20} />
            <Text style={styles.sectionTitle}>AI Motivation Tone</Text>
          </View>

          <Text style={styles.subText}>Select how your companion communicates:</Text>
          <View style={styles.stylePickerRow}>
            {stylesList.map((st) => {
              const selected = profile.motivationStyle === st;
              return (
                <TouchableOpacity
                  key={st}
                  style={[styles.styleChip, selected && styles.styleChipSelected]}
                  onPress={() => updateProfile({ motivationStyle: st })}
                >
                  <Text style={[styles.styleChipText, selected && styles.styleChipTextSelected]}>
                    {st}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.divider} />

          <View style={styles.switchRow}>
            <View style={styles.rowAlign}>
              <Mic color={colors.accentCyan} size={18} />
              <Text style={styles.switchLabel}>Enable Voice Companion</Text>
            </View>
            <Switch
              value={profile.aiVoiceEnabled}
              onValueChange={(val) => updateProfile({ aiVoiceEnabled: val })}
              trackColor={{ false: '#334155', true: colors.accentCyan }}
            />
          </View>
        </GlassCard>

        {/* Personal Memory Bank Button */}
        <GlassCard style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Brain color={colors.accentGold} size={20} />
              <View>
                <Text style={styles.sectionTitle}>Personal Memory Bank</Text>
                <Text style={styles.subText}>{memories.length} facts remembered by Aura</Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.manageMemoriesBtn}
              onPress={() => router.push('/(modals)/memories')}
            >
              <Text style={styles.manageMemoriesText}>Manage</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

        {/* Alarms Management */}
        <GlassCard style={styles.card}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Bell color={colors.accentBlue} size={20} />
              <Text style={styles.sectionTitle}>Configured Alarms</Text>
            </View>
          </View>

          {alarms.map((alarm) => (
            <View key={alarm.id} style={styles.alarmItem}>
              <View>
                <Text style={styles.alarmTime}>{alarm.time}</Text>
                <Text style={styles.alarmDays}>{alarm.label} • {alarm.days.join(', ')}</Text>
              </View>
              <Switch
                value={alarm.enabled}
                onValueChange={() => toggleAlarm(alarm.id)}
                trackColor={{ false: '#334155', true: colors.accentCyan }}
              />
            </View>
          ))}
          {alarms.length === 0 ? (
            <Text style={styles.subText}>No alarms are configured. Scheduled alarms are not available in this build.</Text>
          ) : null}
        </GlassCard>

        {/* Local data and privacy */}
        <GlassCard style={styles.card}>
          <View style={styles.rowAlign}>
            <Shield color={colors.accentPink} size={20} />
            <Text style={styles.sectionTitle}>Local Data & Privacy</Text>
          </View>
          <Text style={styles.subText}>Your profile and activity stay on this device. Aura does not sync data to an account.</Text>

          <TouchableOpacity
            style={styles.demoResetBtn}
            onPress={confirmReset}
          >
            <Trash2 color={colors.textPrimary} size={16} />
            <Text style={styles.demoResetText}>Clear Local Data</Text>
          </TouchableOpacity>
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
  card: {
    marginBottom: 14,
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  infoLabel: {
    color: colors.textMuted,
    fontSize: 13,
  },
  infoValue: {
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 13,
  },
  subText: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 6,
    marginBottom: 10,
  },
  stylePickerRow: {
    flexDirection: 'row',
    gap: 8,
  },
  styleChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  styleChipSelected: {
    backgroundColor: 'rgba(0, 242, 254, 0.15)',
    borderColor: colors.accentCyan,
  },
  styleChipText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  styleChipTextSelected: {
    color: colors.accentCyan,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: colors.surfaceBorder,
    marginVertical: 12,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchLabel: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  manageMemoriesBtn: {
    backgroundColor: 'rgba(255, 184, 0, 0.15)',
    borderColor: colors.accentGold,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
  },
  manageMemoriesText: {
    color: colors.accentGold,
    fontWeight: '700',
    fontSize: 12,
  },
  alarmItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 12,
    borderRadius: 12,
    marginTop: 10,
  },
  alarmTime: {
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  alarmDays: {
    fontSize: 11,
    color: colors.textMuted,
  },
  demoResetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    padding: 12,
    borderRadius: 14,
    marginTop: 12,
  },
  demoResetText: {
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
});
