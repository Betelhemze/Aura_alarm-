import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  glow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, style, glow = false }) => {
  return (
    <View style={[styles.card, glow && styles.glow, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: 18,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  glow: {
    borderColor: 'rgba(0, 242, 254, 0.4)',
    shadowColor: colors.accentCyan,
    shadowOpacity: 0.35,
    shadowRadius: 12,
  },
});
