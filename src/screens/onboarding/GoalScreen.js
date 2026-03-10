import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import { OnboardingScreen, QuestionHeader, OptionCard, PrimaryButton } from '../../components/OnboardingComponents';
import { Spacing } from '../../theme';

const GOALS = [
  { value: 'lose_weight',  emoji: '🔥', label: 'Lose weight',        sublabel: 'Reduce body fat, look and feel leaner' },
  { value: 'maintain',     emoji: '⚖️', label: 'Maintain weight',    sublabel: 'Stay where I am, build healthy habits' },
  { value: 'build_muscle', emoji: '💪', label: 'Build muscle',       sublabel: 'Gain strength and lean mass' },
  { value: 'mindful',      emoji: '🧘', label: 'Eat more mindfully', sublabel: 'Understand what I eat, no strict targets' },
];

export default function GoalScreen({ navigation }) {
  const [selected, setSelected] = useState(null);

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('Sex', { goal: selected });
  }

  return (
    <OnboardingScreen progress={1} total={8}>
      <QuestionHeader
        question="What's your goal?"
        subtitle="This shapes your daily calorie and macro targets."
      />
      <View style={{ gap: Spacing.xs }}>
        {GOALS.map(g => (
          <OptionCard
            key={g.value}
            emoji={g.emoji}
            label={g.label}
            sublabel={g.sublabel}
            selected={selected === g.value}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setSelected(g.value);
            }}
          />
        ))}
      </View>
      <PrimaryButton label="Continue" onPress={handleNext} disabled={!selected} />
    </OnboardingScreen>
  );
}
