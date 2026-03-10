import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { OnboardingScreen, QuestionHeader, PrimaryButton } from '../../components/OnboardingComponents';
import { Colors, Typography, Spacing } from '../../theme';

export default function AgeScreen({ navigation, route }) {
  const [age, setAge] = useState('');
  const params = route.params || {};
  const valid  = parseInt(age) >= 10 && parseInt(age) <= 100;

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('Height', { ...params, age: parseInt(age) });
  }

  return (
    <OnboardingScreen progress={3} total={8} onBack={() => navigation.goBack()}>
      <QuestionHeader
        question="How old are you?"
        subtitle="Age affects your metabolic rate."
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={age}
          onChangeText={setAge}
          keyboardType="number-pad"
          placeholder="26"
          placeholderTextColor={Colors.light.textSubtle}
          maxLength={3}
          autoFocus
        />
        <Text style={styles.unit}>years</Text>
      </View>
      <PrimaryButton label="Continue" onPress={handleNext} disabled={!valid} />
    </OnboardingScreen>
  );
}

const styles = StyleSheet.create({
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
  unit: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 16,
    color: Colors.light.textMuted,
  },
});
