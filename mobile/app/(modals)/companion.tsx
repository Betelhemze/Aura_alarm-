import React, { useState, useEffect } from 'react';
import { Alert, View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { X, Mic, Square, Send, Volume2, Sparkles, CloudRain, Waves, Trees, VolumeX } from 'lucide-react-native';
import { useApp } from '../../src/context/AppContext';
import { AiOrb } from '../../src/components/AiOrb';
import { VoiceWaveform } from '../../src/components/VoiceWaveform';
import { colors } from '../../src/theme/colors';
import { VoiceEngine, VoicePersona } from '../../src/services/voiceEngine';
import { SoundscapeService, SoundscapeType } from '../../src/services/soundscapeService';
import { ApiClient } from '../../src/services/apiClient';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function CompanionModal() {
  const router = useRouter();
  const { profile, updateProfile, goals, tasks, sleepData, aiState, setAiState } = useApp();

  const [messages, setMessages] = useState<Message[]>([]);
  const [textInput, setTextInput] = useState('');
  const [isListening, setIsListening] = useState(false);

  const activePersona: VoicePersona = profile.voicePersona || 'female';
  const activeSoundscape: SoundscapeType = profile.soundscape || 'rain';

  useEffect(() => {
    // Start ambient background soundscape if enabled
    if (activeSoundscape && activeSoundscape !== 'none') {
      SoundscapeService.play(activeSoundscape);
    }

    // Initiate initial morning greeting upon modal launch
    (async () => {
      setAiState('thinking');
      const initialGreeting = await ApiClient.getMorningGreeting(profile, goals, tasks, sleepData);
      
      const firstMsg: Message = { id: `m-${Date.now()}`, role: 'assistant', content: initialGreeting };
      setMessages([firstMsg]);
      
      // Speak greeting using chosen persona
      setAiState('speaking');
      VoiceEngine.speak(
        initialGreeting,
        undefined,
        () => { setAiState('idle'); },
        activePersona
      );
    })();

    return () => {
      VoiceEngine.stop();
      SoundscapeService.stop();
      setAiState('idle');
    };
  }, []);

  const handleSoundscapeChange = (type: SoundscapeType) => {
    updateProfile({ soundscape: type });
    SoundscapeService.play(type);
  };

  const handlePersonaChange = (persona: VoicePersona) => {
    updateProfile({ voicePersona: persona });
  };

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    VoiceEngine.stop();
    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', content: userText };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setTextInput('');

    setAiState('thinking');

    // Fetch AI response
    const historyPayload = updatedHistory.map(m => ({ role: m.role, content: m.content }));
    const aiResponse = await ApiClient.sendChatMessage(historyPayload, userText, profile, goals, tasks);

    const aiMsg: Message = { id: `a-${Date.now()}`, role: 'assistant', content: aiResponse };
    setMessages(prev => [...prev, aiMsg]);

    // Speak AI response using active persona
    setAiState('speaking');
    VoiceEngine.speak(
      aiResponse,
      undefined,
      () => { setAiState('idle'); },
      activePersona
    );
  };

  const handleMicPress = () => {
    if (aiState === 'speaking') {
      VoiceEngine.stop();
      setAiState('idle');
      return;
    }

    if (isListening) {
      setIsListening(false);
      setAiState('idle');
      return;
    }

    setIsListening(true);
    setAiState('listening');

    VoiceEngine.startListening(
      (transcript) => {
        setIsListening(false);
        handleSendMessage(transcript);
      },
      (error) => {
        setIsListening(false);
        setAiState('idle');
        Alert.alert(
          'Speech recognition unavailable',
          error instanceof Error ? error.message : 'You can type your message instead.'
        );
      }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTitleBox}>
            <Sparkles color={colors.accentCyan} size={16} />
            <Text style={styles.headerTitle}>Aura Morning Companion</Text>
          </View>

          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => {
              VoiceEngine.stop();
              SoundscapeService.stop();
              router.back();
            }}
          >
            <X color={colors.textPrimary} size={20} />
          </TouchableOpacity>
        </View>

        {/* Central Orb Visualizer */}
        <View style={styles.orbSection}>
          <AiOrb state={aiState} size={160} onPress={handleMicPress} />
          
          <View style={styles.statusBox}>
            {aiState === 'speaking' ? (
              <VoiceWaveform active />
            ) : (
              <Text style={styles.statusText}>
                {aiState === 'listening' ? 'Listening to your voice...' :
                 aiState === 'thinking' ? 'Thinking...' :
                 'Tap mic or orb to speak'}
              </Text>
            )}
          </View>

          {/* Quick Voice & Ambient Sound Controls */}
          <View style={styles.quickControlsRow}>
            {/* Persona Selector */}
            <View style={styles.personaRow}>
              <TouchableOpacity
                style={[styles.personaChip, activePersona === 'female' && styles.personaChipActive]}
                onPress={() => handlePersonaChange('female')}
              >
                <Text style={[styles.personaChipText, activePersona === 'female' && styles.personaChipTextActive]}>
                  👩 Aura (Female)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.personaChip, activePersona === 'male' && styles.personaChipActive]}
                onPress={() => handlePersonaChange('male')}
              >
                <Text style={[styles.personaChipText, activePersona === 'male' && styles.personaChipTextActive]}>
                  👨 Atlas (Male)
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.personaChip, activePersona === 'serene' && styles.personaChipActive]}
                onPress={() => handlePersonaChange('serene')}
              >
                <Text style={[styles.personaChipText, activePersona === 'serene' && styles.personaChipTextActive]}>
                  🧘 Serene (Calm)
                </Text>
              </TouchableOpacity>
            </View>

            {/* Soundscape Toggles */}
            <View style={styles.soundscapeRow}>
              <TouchableOpacity
                style={[styles.soundIconBtn, activeSoundscape === 'rain' && styles.soundIconBtnActive]}
                onPress={() => handleSoundscapeChange('rain')}
              >
                <CloudRain size={14} color={activeSoundscape === 'rain' ? colors.accentCyan : colors.textMuted} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.soundIconBtn, activeSoundscape === 'waves' && styles.soundIconBtnActive]}
                onPress={() => handleSoundscapeChange('waves')}
              >
                <Waves size={14} color={activeSoundscape === 'waves' ? colors.accentCyan : colors.textMuted} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.soundIconBtn, activeSoundscape === 'forest' && styles.soundIconBtnActive]}
                onPress={() => handleSoundscapeChange('forest')}
              >
                <Trees size={14} color={activeSoundscape === 'forest' ? colors.accentCyan : colors.textMuted} />
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.soundIconBtn, activeSoundscape === 'none' && styles.soundIconBtnActive]}
                onPress={() => handleSoundscapeChange('none')}
              >
                <VolumeX size={14} color={activeSoundscape === 'none' ? colors.accentCyan : colors.textMuted} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Conversation Transcript Area */}
        <ScrollView style={styles.transcriptArea} contentContainerStyle={styles.transcriptContent}>
          {messages.map((m) => (
            <View
              key={m.id}
              style={[
                styles.bubble,
                m.role === 'user' ? styles.userBubble : styles.assistantBubble,
              ]}
            >
              <Text style={styles.bubbleRole}>
                {m.role === 'assistant' ? (activePersona === 'male' ? 'Atlas' : activePersona === 'serene' ? 'Serene' : 'Aura') : profile.name}
              </Text>
              <Text style={styles.bubbleText}>{m.content}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Controls & Text Fallback Input */}
        <View style={styles.controlsSection}>
          <View style={styles.inputRow}>
            <TextInput
              style={styles.textInput}
              placeholder="Or type a message..."
              placeholderTextColor={colors.textMuted}
              value={textInput}
              onChangeText={setTextInput}
              onSubmitEditing={() => handleSendMessage(textInput)}
            />

            <TouchableOpacity
              style={styles.sendBtn}
              onPress={() => handleSendMessage(textInput)}
            >
              <Send color="#0B0F19" size={16} />
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.micBtn,
                aiState === 'listening' && { backgroundColor: colors.accentGold },
                aiState === 'speaking' && { backgroundColor: colors.accentPink },
              ]}
              onPress={handleMicPress}
            >
              {aiState === 'speaking' ? (
                <Square color="#0B0F19" size={18} />
              ) : (
                <Mic color="#0B0F19" size={18} />
              )}
            </TouchableOpacity>
          </View>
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
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 16,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  closeBtn: {
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 20,
  },
  orbSection: {
    alignItems: 'center',
    marginVertical: 10,
  },
  statusBox: {
    marginTop: 10,
    minHeight: 24,
    justifyContent: 'center',
  },
  statusText: {
    fontSize: 13,
    color: colors.textMuted,
  },
  quickControlsRow: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  personaRow: {
    flexDirection: 'row',
    gap: 6,
  },
  personaChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  personaChipActive: {
    backgroundColor: 'rgba(0, 242, 254, 0.15)',
    borderColor: colors.accentCyan,
  },
  personaChipText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  personaChipTextActive: {
    color: colors.accentCyan,
    fontWeight: '700',
  },
  soundscapeRow: {
    flexDirection: 'row',
    gap: 12,
  },
  soundIconBtn: {
    padding: 6,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  soundIconBtnActive: {
    borderColor: colors.accentCyan,
    backgroundColor: 'rgba(0, 242, 254, 0.15)',
  },
  transcriptArea: {
    flex: 1,
    marginVertical: 10,
  },
  transcriptContent: {
    gap: 10,
  },
  bubble: {
    maxWidth: '85%',
    padding: 12,
    borderRadius: 16,
  },
  assistantBubble: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderBottomLeftRadius: 4,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(0, 242, 254, 0.15)',
    borderBottomRightRadius: 4,
  },
  bubbleRole: {
    fontSize: 10,
    color: colors.accentCyan,
    fontWeight: '700',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  bubbleText: {
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 20,
  },
  controlsSection: {
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: colors.textPrimary,
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: colors.accentCyan,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  micBtn: {
    backgroundColor: colors.accentCyan,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
