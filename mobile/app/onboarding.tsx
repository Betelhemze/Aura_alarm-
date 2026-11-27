import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, SafeAreaView, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Sparkles, ArrowRight, ArrowLeft, Mic, Bell, Calendar, Heart, Check } from 'lucide-react-native';
import { useApp } from '../src/context/AppContext';
import { GlassCard } from '../src/components/GlassCard';
import { colors } from '../src/theme/colors';
import { MotivationStyle } from '../src/types';

export default function OnboardingScreen() {
  const router = useRouter();
  const { updateProfile, addGoal } = useApp();
  const [step, setStep] = useState(1);

  // Form states
  const [name, setName] = useState('Betelhem');
  const [goalText, setGoalText] = useState('Build my UI/UX portfolio');
  const [wakeTime, setWakeTime] = useState('07:00');
  const [motivationStyle, setMotivationStyle] = useState<MotivationStyle>('Balanced');
  const [aiVoiceEnabled, setAiVoiceEnabled] = useState(true);

  // Permission toggles
  const [micPerm, setMicPerm] = useState(true);
  const [notifPerm, setNotifPerm] = useState(true);
  const [calPerm, setCalPerm] = useState(true);
  const [healthPerm, setHealthPerm] = useState(true);

  const handleFinish = () => {
    updateProfile({
      name,
      wakeUpTime: wakeTime,
      motivationStyle,
      aiVoiceEnabled,
      morningConversationEnabled: aiVoiceEnabled,
      isOnboarded: true,
    });
    if (goalText.trim()) {
      addGoal({
        title: goalText,
        description: 'Set during onboarding',
        category: 'Career',
        deadline: 'September 15',
        priority: 'High',
        progress: 10,
        status: 'active',
      });
    }
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Step Indicator Bar */}
        <View style={styles.stepIndicatorRow}>
          {[1, 2, 3, 4, 5, 6, 7].map((s) => (
            <View
              key={s}
              style={[
                styles.stepDot,
                s === step && styles.stepDotActive,
                s < step && styles.stepDotDone,
              ]}
            />
          ))}
        </View>

        {/* Screen 1: Welcome */}
        {step === 1 && (
          <View style={styles.stepContent}>
            <View style={styles.iconCircle}>
              <Sparkles color={colors.accentCyan} size={36} />
            </View>
            <Text style={styles.heroTitle}>Meet your new morning companion.</Text>
            <Text style={styles.heroSub}>
              Aura wakes you gently and starts your day with personalized AI voice briefings, goal tracking, and dynamic routine guidance.
            </Text>
          </View>
        )}

        {/* Screen 2: Name */}
        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>What should I call you?</Text>
            <Text style={styles.stepSub}>Your AI companion will greet you by name every morning.</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor={colors.textMuted}
            />
          </View>
        )}

        {/* Screen 3: Goals */}
        {step === 3 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>What are you working toward?</Text>
            <Text style={styles.stepSub}>Mention your top focus so Aura can align your morning briefings.</Text>
            <TextInput
              style={[styles.input, { height: 80 }]}
              value={goalText}
              onChangeText={setGoalText}
              placeholder="e.g. Build my UI/UX portfolio"
              placeholderTextColor={colors.textMuted}
              multiline
            />
          </View>
        )}

        {/* Screen 4: Wake-up Time */}
        {step === 4 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>What time do you usually wake up?</Text>
            <Text style={styles.stepSub}>Aura triggers the wake-up voice conversation at your alarm time.</Text>
            <TextInput
              style={styles.input}
              value={wakeTime}
              onChangeText={setWakeTime}
              placeholder="e.g. 07:00"
              placeholderTextColor={colors.textMuted}
            />
          </View>
        )}

        {/* Screen 5: Motivation Style */}
        {step === 5 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>How do you like your motivation?</Text>
            <Text style={styles.stepSub}>Select the tone Aura uses when waking you up.</Text>

            {(['Gentle', 'Balanced', 'Direct', 'Energetic'] as MotivationStyle[]).map((style) => (
              <TouchableOpacity
                key={style}
                style={[
                  styles.optionCard,
                  motivationStyle === style && styles.optionCardSelected,
                ]}
                onPress={() => setMotivationStyle(style)}
              >
                <Text style={[
                  styles.optionTitle,
                  motivationStyle === style && { color: colors.accentCyan }
                ]}>
                  {style}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Screen 6: AI Voice Companion Toggle */}
        {step === 6 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Want me to talk to you every morning?</Text>
            <Text style={styles.stepSub}>Enable interactive morning voice conversations.</Text>

            <GlassCard glow style={styles.toggleCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.toggleText}>AI Morning Voice Companion</Text>
                <Switch
                  value={aiVoiceEnabled}
                  onValueChange={setAiVoiceEnabled}
                  trackColor={{ false: '#334155', true: colors.accentCyan }}
                />
              </View>
            </GlassCard>
          </View>
        )}

        {/* Screen 7: Permission Request Primers */}
        {step === 7 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Device Permissions</Text>
            <Text style={styles.stepSub}>Aura requests permissions to deliver seamless voice alarm interactions.</Text>

            <GlassCard style={styles.permCard}>
              <View style={styles.rowBetween}>
                <View style={styles.rowAlign}>
                  <Mic color={colors.accentCyan} size={18} />
                  <View style={{ flex: 1, marginLeft: 8 }}>
                    <Text style={styles.permTitle}>Microphone</Text>
                    <Text style={styles.permDesc}>Required for voice conversation turns.</Text>
                  </View>
                </View>
                <Switch value={micPerm} onValueChange={setMicPerm} trackColor={{ false: '#334155', true: colors.accentCyan }} />
              </View>
            </GlassCard>

            <GlassCard style={styles.permCard}>
              <View style={styles.rowBetween}>
                <View style={styles.rowAlign}>
                  <Bell color={colors.accentGold} size={18} />
                  <View style={{ flex: 1, marginLeft: 8 }}>
                    <Text style={styles.permTitle}>Notifications</Text>
                    <Text style={styles.permDesc}>Required to trigger morning alarm alerts.</Text>
                  </View>
                </View>
                <Switch value={notifPerm} onValueChange={setNotifPerm} trackColor={{ false: '#334155', true: colors.accentCyan }} />
              </View>
            </GlassCard>
          </View>
        )}

        {/* Footer Navigation Buttons */}
        <View style={styles.footer}>
          {step > 1 ? (
            <TouchableOpacity style={styles.backBtn} onPress={() => setStep(step - 1)}>
              <ArrowLeft color={colors.textMuted} size={20} />
            </TouchableOpacity>
          ) : <View />}

          {step < 7 ? (
            <TouchableOpacity style={styles.nextBtn} onPress={() => setStep(step + 1)}>
              <Text style={styles.nextBtnText}>Continue</Text>
              <ArrowRight color="#0B0F19" size={18} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.finishBtn} onPress={handleFinish}>
              <Text style={styles.nextBtnText}>Get Started</Text>
              <Check color="#0B0F19" size={18} />
            </TouchableOpacity>
          )}
        </View>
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
  stepIndicatorRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 10,
    justifyContent: 'center',
  },
  stepDot: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  stepDotActive: {
    backgroundColor: colors.accentCyan,
  },
  stepDotDone: {
    backgroundColor: colors.accentBlue,
  },
  stepContent: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 20,
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(0, 242, 254, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 28,
    color: colors.textPrimary,
    fontWeight: '800',
    marginBottom: 12,
  },
  heroSub: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  stepTitle: {
    fontSize: 24,
    color: colors.textPrimary,
    fontWeight: '800',
    marginBottom: 8,
  },
  stepSub: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 20,
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.surfaceBorder,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    color: colors.textPrimary,
    fontSize: 16,
  },
  optionCard: {
    backgroundColor: colors.surface,
    borderColor: colors.surfaceBorder,
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },
  optionCardSelected: {
    borderColor: colors.accentCyan,
    backgroundColor: 'rgba(0, 242, 254, 0.1)',
  },
  optionTitle: {
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  toggleCard: {
    padding: 16,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowAlign: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 15,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  permCard: {
    marginBottom: 10,
    padding: 12,
  },
  permTitle: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  permDesc: {
    fontSize: 11,
    color: colors.textMuted,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentCyan,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  finishBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentCyan,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  nextBtnText: {
    color: '#0B0F19',
    fontSize: 15,
    fontWeight: '700',
  },
});
