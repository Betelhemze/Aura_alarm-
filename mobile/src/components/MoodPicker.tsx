import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MoodType } from '../types';
import { colors } from '../theme/colors';

const MOODS: { type: MoodType; emoji: string; label: string }[] = [
  { type: 'Great', emoji: '🤩', label: 'Great' },
  { type: 'Good', emoji: '😊', label: 'Good' },
  { type: 'Okay', emoji: '😐', label: 'Okay' },
  { type: 'Tired', emoji: '😴', label: 'Tired' },
  { type: 'Stressed', emoji: '🤯', label: 'Stressed' },
  { type: 'Low', emoji: '😔', label: 'Low' },
];

interface MoodPickerProps {
  selectedMood: MoodType | null;
  onSelectMood: (mood: MoodType) => void;
}

export const MoodPicker: React.FC<MoodPickerProps> = ({ selectedMood, onSelectMood }) => {
  return (
    <View style={styles.container}>
      {MOODS.map((m) => {
        const isSelected = selectedMood === m.type;
        return (
          <TouchableOpacity
            key={m.type}
            activeOpacity={0.8}
            onPress={() => onSelectMood(m.type)}
            style={[styles.moodItem, isSelected && styles.moodItemSelected]}
          >
            <Text style={styles.emoji}>{m.emoji}</Text>
            <Text style={[styles.label, isSelected && styles.labelSelected]}>{m.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  moodItem: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: 'transparent',
    minWidth: 54,
  },
  moodItemSelected: {
    backgroundColor: 'rgba(0, 242, 254, 0.12)',
    borderColor: colors.accentCyan,
  },
  emoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  label: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '600',
  },
  labelSelected: {
    color: colors.accentCyan,
  },
});
