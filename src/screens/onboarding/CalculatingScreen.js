import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../theme';
import { calculateTargets } from '../../utils/calculations';

const STEPS = [
  'Calculating your metabolism',
  'Setting your calorie target',
  'Balancing your macros',
  'Personalising your dashboard',
];

export default function CalculatingScreen({ navigation, route }) {
  const params = route.params || {};
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = STEPS.map((_, i) =>
      setTimeout(() => setStep(i + 1), 400 + i * 500)
    );
    const navTimer = setTimeout(() => {
      const targets = calculateTargets({
        weightKg:       params.weightKg,
        heightCm:       params.heightCm,
        age:            params.age,
        sex:            params.sex,
        activityLevel:  params.activityLevel,
        goal:           params.goal,
        goalAdjustment: params.goalAdjustment,
      });
      navigation.replace('Results', { ...params, targets });
    }, 400 + STEPS.length * 500 + 600);

    return () => { timers.forEach(clearTimeout); clearTimeout(navTimer); };
  }, []);

  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.logoWrap}>
        <Text style={styles.logo}>intake</Text>
        <View style={styles.dot} />
      </View>
      <View style={styles.steps}>
        {STEPS.map((s, i) => (
          <View key={i} style={[styles.stepRow, { opacity: step > i ? 1 : 0.3 }]}>
            <Text style={styles.check}>{step > i ? '✓' : '○'}</Text>
            <Text style={[styles.stepLabel, step > i && styles.stepDone]}>{s}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'center',
    gap: Spacing.xxl,
  },
  logoWrap: { flexDirection: 'row', alignItems: 'flex-start', gap: 4, justifyContent: 'center' },
  logo: { fontFamily: 'Syne_800ExtraBold', fontSize: 40, color: Colors.light.textPrimary, letterSpacing: -1.5 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.coral, marginTop: 8 },
  steps: { gap: Spacing.lg },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  check: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 18, color: Colors.coral, width: 24 },
  stepLabel: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 16, color: Colors.light.textMuted },
  stepDone: { fontFamily: 'PlusJakartaSans_600SemiBold', color: Colors.light.textPrimary },
});
