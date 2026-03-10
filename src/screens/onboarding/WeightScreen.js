import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { OnboardingScreen, QuestionHeader, PrimaryButton } from '../../components/OnboardingComponents';
import { Colors, Spacing, Radius } from '../../theme';
import { lbsToKg } from '../../utils/calculations';

export default function WeightScreen({ navigation, route }) {
  const [unit, setUnit]     = useState('kg');
  const [weight, setWeight] = useState('');
  const params = route.params || {};

  const isValid = unit === 'kg'
    ? parseFloat(weight) >= 30 && parseFloat(weight) <= 300
    : parseFloat(weight) >= 66 && parseFloat(weight) <= 660;

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const weightKg = unit === 'kg' ? parseFloat(weight) : lbsToKg(parseFloat(weight));
    navigation.navigate('Activity', { ...params, weightKg });
  }

  return (
    <OnboardingScreen progress={5} total={8} onBack={() => navigation.goBack()}>
      <QuestionHeader
        question="What's your current weight?"
        subtitle="This stays private and is only used to calculate your targets."
      />

      <View style={styles.toggleRow}>
        {['kg', 'lbs'].map(u => (
          <TouchableOpacity
            key={u}
            style={[styles.toggle, unit === u && styles.toggleActive]}
            onPress={() => setUnit(u)}
          >
            <Text style={[styles.toggleText, unit === u && styles.toggleTextActive]}>{u}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={weight}
          onChangeText={setWeight}
          keyboardType="decimal-pad"
          placeholder={unit === 'kg' ? '72' : '158'}
          placeholderTextColor={Colors.light.textSubtle}
          maxLength={5}
          autoFocus
        />
        <Text style={styles.unit}>{unit}</Text>
      </View>

      <PrimaryButton label="Continue" onPress={handleNext} disabled={!isValid} />
    </OnboardingScreen>
  );
}

const styles = StyleSheet.create({
  toggleRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.xl },
  toggle: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.light.border,
  },
  toggleActive: { borderColor: Colors.coral, backgroundColor: '#FFF1EE' },
  toggleText: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14, color: Colors.light.textMuted },
  toggleTextActive: { color: Colors.coral },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: Colors.coral,
    paddingBottom: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  input: {
    fontFamily: 'Syne_700Bold',
    fontSize: 40,
    color: Colors.light.textPrimary,
    flex: 1,
    padding: 0,
  },
  unit: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 16, color: Colors.light.textMuted },
});
