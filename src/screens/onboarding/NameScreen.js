import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { OnboardingScreen, QuestionHeader, PrimaryButton } from '../../components/OnboardingComponents';
import { Colors, Spacing } from '../../theme';

export default function NameScreen({ navigation, route }) {
  const [name, setName] = useState('');
  const params = route.params || {};

  function handleNext(skip = false) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('Calculating', { ...params, name: skip ? '' : name.trim() });
  }

  return (
    <OnboardingScreen progress={8} total={8} onBack={() => navigation.goBack()}>
      <QuestionHeader
        question="Last thing — what should we call you?"
        subtitle="This is how Intake will greet you every day."
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          placeholderTextColor={Colors.light.textSubtle}
          autoFocus
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={() => name.trim() && handleNext()}
        />
      </View>
      <PrimaryButton label="Build my plan" onPress={() => handleNext(false)} />
      <Text style={styles.skip} onPress={() => handleNext(true)}>Skip</Text>
    </OnboardingScreen>
  );
}

const styles = StyleSheet.create({
  inputRow: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.coral,
    paddingBottom: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  input: {
    fontFamily: 'Syne_700Bold',
    fontSize: 36,
    color: Colors.light.textPrimary,
    padding: 0,
  },
  skip: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    color: Colors.light.textMuted,
    textAlign: 'center',
    marginTop: Spacing.md,
    paddingVertical: Spacing.sm,
  },
});
