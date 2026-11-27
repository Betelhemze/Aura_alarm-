import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Flame, Bell, Sparkles, Sun, Moon, Calendar, Zap, CheckCircle2, ChevronRight } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { GlassCard } from '../../src/components/GlassCard';
import { AiOrb } from '../../src/components/AiOrb';
import { MoodPicker } from '../../src/components/MoodPicker';
import { colors } from '../../src/theme/colors';
import { ApiClient } from '../../src/services/apiClient';

export default function HomeScreen() {
  const router = useRouter();
  const {
    profile,
    goals,
    tasks,
    alarms,
    currentMood,
    recordMood,
    sleepData,
    aiState,
    calendarEvents,
  } = useApp();

  const [greetingTime, setGreetingTime] = useState('Good morning');
  const [briefing, setBriefing] = useState({
    focus: goals[0]?.title || 'Finish UI/UX portfolio homepage',
    motivation: 'Small progress is still progress.',
    aiSuggestion: 'Let\'s start with 30 minutes of focused work on your highest priority task.',
  });

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) setGreetingTime('Good morning');
    else if (hour >= 12 && hour < 17) setGreetingTime('Good afternoon');
    else setGreetingTime('Good evening');

    (async () => {
      try {
        const res = await ApiClient.getMorningGreeting(profile, goals, tasks, sleepData);
        // set dynamic briefing fallback if needed
      } catch (e) {
        // quiet fallback
      }
    })();
  }, [profile.name]);

  const completedCount = tasks.filter(t => t.completed).length;
  const nextAlarm = alarms.find(a => a.enabled) || alarms[0];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        {/* Top Header Row */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greetingSub}>{greetingTime},</Text>
            <Text style={styles.greetingName}>{profile.name} ☀️</Text>
          </View>

          <View style={styles.headerBadges}>
            {/* Streak Badge */}
            <View style={styles.streakBadge}>
              <Flame color={colors.accentGold} size={18} />
              <Text style={styles.streakText}>{profile.streakDays}d</Text>
            </View>

            {/* Test Alarm Simulation Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.testAlarmBtn}
              onPress={() => router.push('/(modals)/wakeup')}
            >
              <Bell color={colors.accentCyan} size={18} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Main AI Voice Companion Card */}
        <GlassCard glow style={styles.companionCard}>
          <View style={styles.companionHeader}>
            <View style={styles.aiTag}>
              <Sparkles color={colors.accentCyan} size={14} />
              <Text style={styles.aiTagText}>AI MORNING COMPANION</Text>
            </View>
            <Text style={styles.sleepBadge}>Sleep: {sleepData.durationHours}h ({sleepData.qualityPercentage}%)</Text>
          </View>

          <View style={styles.orbContainer}>
            <AiOrb
              state={aiState}
              size={150}
              onPress={() => router.push('/(modals)/companion')}
            />
          </View>

          <Text style={styles.companionSub}>
            Tap orb to start a natural morning conversation
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.startTalkBtn}
            onPress={() => router.push('/(modals)/companion')}
          >
            <Zap color="#0B0F19" size={18} />
            <Text style={styles.startTalkText}>Talk to Aura</Text>
          </TouchableOpacity>
        </GlassCard>

        {/* Today's Overview Metrics Grid */}
        <View style={styles.metricsGrid}>
          {/* Progress Card */}
          <GlassCard style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <CheckCircle2 color={colors.accentEmerald} size={18} />
              <Text style={styles.metricTitle}>Progress</Text>
            </View>
            <Text style={styles.metricValue}>
              {completedCount} <Text style={styles.metricTotal}>/ {tasks.length}</Text>
            </Text>
            <Text style={styles.metricSub}>Tasks completed today</Text>
          </GlassCard>

          {/* Next Alarm Card */}
          <GlassCard style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <Bell color={colors.accentBlue} size={18} />
              <Text style={styles.metricTitle}>Next Alarm</Text>
            </View>
            <Text style={styles.metricValue}>{nextAlarm?.time || '07:00 AM'}</Text>
            <Text style={styles.metricSub}>{nextAlarm?.days.join(', ') || 'Weekdays'}</Text>
          </GlassCard>
        </View>

        {/* Today's Focus & Daily Briefing */}
        <GlassCard style={styles.briefingCard}>
          <View style={styles.briefingHeader}>
            <View style={styles.rowAlign}>
              <Sun color={colors.accentGold} size={20} />
              <Text style={styles.sectionTitle}>Today's Focus</Text>
            </View>
            <Text style={styles.priorityBadge}>High Priority</Text>
          </View>

          <Text style={styles.focusText}>{goals[0]?.title || 'Finish UI/UX Portfolio'}</Text>
          <Text style={styles.focusSub}>Target task: Finish homepage design before 11:00 AM</Text>

          <View style={styles.divider} />

          <View style={styles.aiSuggestionBox}>
            <Sparkles color={colors.accentCyan} size={16} />
            <Text style={styles.aiSuggestionText}>{briefing.aiSuggestion}</Text>
          </View>

          <View style={styles.quoteBox}>
            <Text style={styles.quoteText}>"{briefing.motivation}"</Text>
          </View>
        </GlassCard>

        {/* Morning Mood Check-In */}
        <GlassCard style={styles.moodCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Morning Mood Check</Text>
            <Text style={styles.currentMoodText}>
              Status: <Text style={{ color: colors.accentCyan }}>{currentMood || 'Not set'}</Text>
            </Text>
          </View>
          <MoodPicker
            selectedMood={currentMood}
            onSelectMood={(mood) => recordMood(mood)}
          />
        </GlassCard>

        {/* Calendar Events Snippet */}
        <GlassCard style={styles.calendarCard}>
          <View style={styles.rowBetween}>
            <View style={styles.rowAlign}>
              <Calendar color={colors.accentPurple} size={18} />
              <Text style={styles.sectionTitle}>Today's Events</Text>
            </View>
            <Text style={styles.eventCount}>{calendarEvents.length} events</Text>
          </View>

          {calendarEvents.map((event) => (
            <View key={event.id} style={styles.eventItem}>
              <View style={styles.eventTimeBox}>
                <Text style={styles.eventTime}>{event.startTime}</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>{event.title}</Text>
                <Text style={styles.eventLoc}>{event.location}</Text>
              </View>
            </View>
          ))}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  greetingSub: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
  greetingName: {
    fontSize: 26,
    color: colors.textPrimary,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 184, 0, 0.12)',
    borderColor: 'rgba(255, 184, 0, 0.3)',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  streakText: {
    color: colors.accentGold,
    fontSize: 13,
    fontWeight: '700',
  },
  testAlarmBtn: {
    backgroundColor: colors.surface,
    borderColor: colors.surfaceBorder,
    borderWidth: 1,
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  companionCard: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 12,
  },
  companionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginBottom: 16,
  },
  aiTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 242, 254, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  aiTagText: {
    color: colors.accentCyan,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  sleepBadge: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '500',
  },
  orbContainer: {
    marginVertical: 12,
  },
  companionSub: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 8,
    marginBottom: 16,
    textAlign: 'center',
  },
  startTalkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accentCyan,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
    shadowColor: colors.accentCyan,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  startTalkText: {
    color: '#0B0F19',
    fontSize: 15,
    fontWeight: '700',
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 4,
  },
  metricCard: {
    flex: 1,
    padding: 14,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  metricTitle: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 22,
    color: colors.textPrimary,
    fontWeight: '800',
  },
  metricTotal: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
  metricSub: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  briefingCard: {
    marginVertical: 8,
  },
  briefingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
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
  priorityBadge: {
    fontSize: 11,
    color: colors.accentPink,
    backgroundColor: 'rgba(255, 8, 68, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    fontWeight: '700',
  },
  focusText: {
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: '800',
    marginBottom: 4,
  },
  focusSub: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.surfaceBorder,
    marginVertical: 14,
  },
  aiSuggestionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0, 242, 254, 0.06)',
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
  },
  aiSuggestionText: {
    fontSize: 12,
    color: colors.accentCyan,
    flex: 1,
    fontWeight: '500',
  },
  quoteBox: {
    alignItems: 'center',
    paddingVertical: 4,
  },
  quoteText: {
    fontSize: 12,
    fontStyle: 'italic',
    color: colors.textMuted,
  },
  moodCard: {
    marginVertical: 8,
  },
  currentMoodText: {
    fontSize: 12,
    color: colors.textMuted,
  },
  calendarCard: {
    marginVertical: 8,
  },
  eventCount: {
    fontSize: 12,
    color: colors.textMuted,
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    padding: 10,
    borderRadius: 12,
  },
  eventTimeBox: {
    backgroundColor: 'rgba(118, 75, 162, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 10,
  },
  eventTime: {
    fontSize: 11,
    color: colors.accentPurple,
    fontWeight: '700',
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  eventLoc: {
    fontSize: 11,
    color: colors.textMuted,
  },
});
