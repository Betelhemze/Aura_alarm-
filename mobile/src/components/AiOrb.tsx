import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  interpolateColor,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { AIState } from '../types';
import { colors } from '../theme/colors';

interface AiOrbProps {
  state: AIState;
  size?: number;
  onPress?: () => void;
}

export const AiOrb: React.FC<AiOrbProps> = ({ state, size = 160, onPress }) => {
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.4);
  const innerPulse = useSharedValue(1);

  useEffect(() => {
    if (state === 'idle') {
      scale.value = withRepeat(
        withTiming(1.06, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
      glowOpacity.value = withRepeat(
        withTiming(0.6, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    } else if (state === 'listening') {
      scale.value = withRepeat(
        withTiming(1.15, { duration: 600, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
      glowOpacity.value = withTiming(0.9, { duration: 300 });
    } else if (state === 'thinking') {
      scale.value = withRepeat(
        withSequence(
          withTiming(1.08, { duration: 400 }),
          withTiming(0.95, { duration: 400 })
        ),
        -1,
        true
      );
      glowOpacity.value = withRepeat(
        withTiming(0.8, { duration: 400 }),
        -1,
        true
      );
    } else if (state === 'speaking') {
      scale.value = withRepeat(
        withTiming(1.18, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
      glowOpacity.value = withRepeat(
        withTiming(1.0, { duration: 800 }),
        -1,
        true
      );
    }
  }, [state]);

  const animatedOrbStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const animatedGlowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    transform: [{ scale: scale.value * 1.25 }],
  }));

  const getGradientColors = () => {
    switch (state) {
      case 'listening':
        return ['#FFB800', '#FF8C00'] as const;
      case 'thinking':
        return ['#764BA2', '#667EEA'] as const;
      case 'speaking':
        return ['#00F2FE', '#4FACFE'] as const;
      case 'idle':
      default:
        return ['#4FACFE', '#00F2FE'] as const;
    }
  };

  const getLabelText = () => {
    switch (state) {
      case 'listening':
        return '● ● ●';
      case 'thinking':
        return 'Thinking...';
      case 'speaking':
        return 'Speaking...';
      case 'idle':
      default:
        return 'Talk to me';
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.container, { width: size + 40, height: size + 40 }]}
    >
      {/* Outer Glowing Halo */}
      <Animated.View
        style={[
          styles.glow,
          { width: size, height: size, borderRadius: size / 2 },
          animatedGlowStyle,
        ]}
      >
        <LinearGradient
          colors={getGradientColors() as any}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </Animated.View>

      {/* Core Orb */}
      <Animated.View
        style={[
          styles.orb,
          { width: size, height: size, borderRadius: size / 2 },
          animatedOrbStyle,
        ]}
      >
        <LinearGradient
          colors={getGradientColors() as any}
          style={styles.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.content}>
            {state === 'listening' ? (
              <View style={styles.listeningDots}>
                <View style={styles.dot} />
                <View style={styles.dot} />
                <View style={styles.dot} />
              </View>
            ) : (
              <Text style={styles.orbText}>{getLabelText()}</Text>
            )}
          </View>
        </LinearGradient>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  glow: {
    position: 'absolute',
    shadowColor: '#00F2FE',
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 12,
  },
  orb: {
    overflow: 'hidden',
    shadowColor: '#00F2FE',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 12,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  content: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  orbText: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  listeningDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
});
