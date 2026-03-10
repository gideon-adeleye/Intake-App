import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { OnboardingScreen, QuestionHeader, PrimaryButton } from '../../components/OnboardingComponents';
import { Colors, Spacing, Radius } from '../../theme';
import { ftInToCm } from '../../utils/calculations';

export default function HeightScreen({ navigation, route }) {
  const [unit, setUnit]     = useState('cm');
  const [cm, setCm]         = useState('');
  const [ft, setFt]         = useState('');
  const [inches, setInches] = useState('');
  const params = route.params || {};

  const isValid = unit === 'cm'
    ? parseInt(cm) >= 100 && parseInt(cm) <= 250
    : parseInt(ft) >= 3 && parseInt(ft) <= 8;

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const heightCm = unit === 'cm' ? parseInt(cm) : ftInToCm(parseInt(ft), parseInt(inches) || 0);
    navigation.navigate('Weight', { ...params, heightCm });
  }

  return (
    <OnboardingScreen progress={4} total={8} onBack={() => navigation.goBack()}>
      <QuestionHeader question="How tall are you?" />

      <View style={styles.toggleRow}>
        {['cm', 'ft'].map(u => (
          <TouchableOpacity
            key={u}
            style={[styles.toggle, unit === u && styles.toggleActive]}
            onPress={() => setUnit(u)}
          >
            <Text style={[styles.toggleText, unit === u && styles.toggleTextActive]}>{u}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {unit === 'cm' ? (
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={cm}
            onChangeText={setCm}
            keyboardType="number-pad"
            placeholder="175"
            placeholderTextColor={Colors.light.textSubtle}
            maxLength={3}
            autoFocus
          />
          <Text style={styles.unit}>cm</Text>
        </View>
      ) : (
        <View style={{ flexDirection: 'row', gap: Spacing.lg }}>
          <View style={[styles.inputRow, { flex: 1 }]}>
            <TextInput
              style={styles.input}
              value={ft}
              onChangeText={setFt}
              keyboardType="number-pad"
              placeholder="5"
              placeholderTextColor={Colors.light.textSubtle}
              maxLength={1}
              autoFocus
            />
            <Text style={styles.unit}>ft</Text>
          </View>
          <View style={[styles.inputRow, { flex: 1 }]}>
            <TextInput
              style={styles.input}
              value={inches}
              onChangeText={setInches}
              keyboardType="number-pad"
              placeholder="9"
              placeholderTextColor={Colors.light.textSubtle}
              maxLength={2}
            />
            <Text style={styles.unit}>in</Text>
          </View>
        </View>
      )}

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
