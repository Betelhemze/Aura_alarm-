import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { BellOff, Mic, Sparkles, Sun, Volume2 } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { AiOrb } from '../../src/components/AiOrb';
import { colors } from '../../src/theme/colors';
import { VoiceEngine } from '../../src/services/voiceEngine';
import { MoodType } from '../../src/types';

export default function WakeUpModal() {
  const router = useRouter();
  const { profile, recordMood, aiState, setAiState } = useApp();

  const [phase, setPhase] = useState<'alarm' | 'greeting'>('alarm');
  const [greetingText, setGreetingText] = useState('');

  useEffect(() => {
    // Play gentle wake up audio simulation
    const introText = `Good morning, ${profile.name}! It's 7:00 AM. Time to start your morning.`;
    setGreetingText(introText);
    
    setAiState('speaking');
    VoiceEngine.speak(introText, undefined, () => {
      setPhase('greeting');
      setAiState('idle');
    });

    return () => {
      VoiceEngine.stop();
      setAiState('idle');
    };
  }, []);

  const handleMoodSelect = (mood: MoodType) => {
    recordMood(mood);
    VoiceEngine.stop();
    router.replace('/(modals)/companion');
  };

  const handleDismissAlarm = () => {
    VoiceEngine.stop();
    setPhase('greeting');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.badge}>
            <Sun color={colors.accentGold} size={16} />
            <Text style={styles.badgeText}>SMART WAKE-UP ALARM</Text>
          </View>
          <Text style={styles.timeText}>07:00 AM</Text>
        </View>

        {/* Central Orb & Message */}
        <View style={styles.orbSection}>
          <AiOrb state={aiState} size={180} />
          
          <Text style={styles.greetingTitle}>Good morning, {profile.name} ☀️</Text>
          
          <Text style={styles.greetingQuestion}>
            How are you feeling this morning?
          </Text>
        </View>

        {/* Action Buttons */}
        {phase === 'alarm' ? (
          <View style={styles.alarmActionBox}>
            <TouchableOpacity
              style={styles.dismissBtn}
              onPress={handleDismissAlarm}
            >
              <BellOff color="#0B0F19" size={20} />
              <Text style={styles.dismissBtnText}>Dismiss & Talk to Aura</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.moodButtonsSection}>
            <View style={styles.moodGrid}>
              <TouchableOpacity
                style={styles.moodBtn}
                onPress={() => handleMoodSelect('Great')}
              >
                <Text style={styles.moodEmoji}>🤩</Text>
                <Text style={styles.moodLabel}>I'm great</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.moodBtn}
                onPress={() => handleMoodSelect('Good')}
              >
                <Text style={styles.moodEmoji}>😊</Text>
                <Text style={styles.moodLabel}>I'm okay</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.moodBtn}
                onPress={() => handleMoodSelect('Tired')}
              >
                <Text style={styles.moodEmoji}>😴</Text>
                <Text style={styles.moodLabel}>I'm tired</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.moodBtn}
                onPress={() => handleMoodSelect('Stressed')}
              >
                <Text style={styles.moodEmoji}>🤯</Text>
                <Text style={styles.moodLabel}>I'm stressed</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.voiceBtn}
              onPress={() => {
                VoiceEngine.stop();
                router.replace('/(modals)/companion');
              }}
            >
              <Mic color="#0B0F19" size={18} />
              <Text style={styles.voiceBtnText}>Answer by Voice</Text>
            </TouchableOpacity>
          </View>
        )}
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
    padding: 20,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 184, 0, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  badgeText: {
    color: colors.accentGold,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  timeText: {
    fontSize: 48,
    color: colors.textPrimary,
    fontWeight: '800',
    marginTop: 10,
  },
  orbSection: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  greetingTitle: {
    fontSize: 26,
    color: colors.textPrimary,
    fontWeight: '800',
    marginTop: 20,
    textAlign: 'center',
  },
  greetingQuestion: {
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  alarmActionBox: {
    marginBottom: 30,
    alignItems: 'center',
  },
  dismissBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentCyan,
    paddingHorizontal: 28,
    paddingVertical: 16,
    borderRadius: 30,
    gap: 10,
    shadowColor: colors.accentCyan,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  dismissBtnText: {
    color: '#0B0F19',
    fontSize: 16,
    fontWeight: '800',
  },
  moodButtonsSection: {
    marginBottom: 20,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
    marginBottom: 16,
  },
  moodBtn: {
    width: '45%',
    backgroundColor: colors.surface,
    borderColor: colors.surfaceBorder,
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  moodLabel: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  voiceBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentCyan,
    paddingVertical: 14,
    borderRadius: 24,
    gap: 8,
  },
  voiceBtnText: {
    color: '#0B0F19',
    fontSize: 15,
    fontWeight: '700',
  },
});
