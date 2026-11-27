import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors } from '../theme/colors';

export const VoiceWaveform: React.FC<{ active?: boolean }> = ({ active = true }) => {
  const bar1 = useSharedValue(12);
  const bar2 = useSharedValue(24);
  const bar3 = useSharedValue(16);
  const bar4 = useSharedValue(28);
  const bar5 = useSharedValue(14);

  useEffect(() => {
    if (active) {
      bar1.value = withRepeat(withTiming(32, { duration: 400, easing: Easing.sin }), -1, true);
      bar2.value = withRepeat(withTiming(12, { duration: 550, easing: Easing.sin }), -1, true);
      bar3.value = withRepeat(withTiming(36, { duration: 450, easing: Easing.sin }), -1, true);
      bar4.value = withRepeat(withTiming(16, { duration: 500, easing: Easing.sin }), -1, true);
      bar5.value = withRepeat(withTiming(30, { duration: 420, easing: Easing.sin }), -1, true);
    }
  }, [active]);

  const style1 = useAnimatedStyle(() => ({ height: bar1.value }));
  const style2 = useAnimatedStyle(() => ({ height: bar2.value }));
  const style3 = useAnimatedStyle(() => ({ height: bar3.value }));
  const style4 = useAnimatedStyle(() => ({ height: bar4.value }));
  const style5 = useAnimatedStyle(() => ({ height: bar5.value }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.bar, style1]} />
      <Animated.View style={[styles.bar, style2]} />
      <Animated.View style={[styles.bar, style3]} />
      <Animated.View style={[styles.bar, style4]} />
      <Animated.View style={[styles.bar, style5]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 40,
  },
  bar: {
    width: 4,
    borderRadius: 2,
    backgroundColor: colors.accentCyan,
  },
});
