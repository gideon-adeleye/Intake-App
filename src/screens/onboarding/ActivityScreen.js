import React, { useState } from 'react';
import * as Haptics from 'expo-haptics';
import { OnboardingScreen, QuestionHeader, OptionCard, PrimaryButton } from '../../components/OnboardingComponents';

const OPTIONS = [
  { value: 'sedentary',         emoji: '🪑', label: 'Mostly sitting',    sublabel: 'Office work, studying, low movement' },
  { value: 'lightly_active',    emoji: '🚶', label: 'Lightly active',    sublabel: 'Some walking, light exercise 1–2x/week' },
  { value: 'moderately_active', emoji: '🏃', label: 'Moderately active', sublabel: 'Regular exercise 3–4x/week' },
  { value: 'very_active',       emoji: '💪', label: 'Very active',       sublabel: 'Hard training 5–6x/week or physical job' },
  { value: 'athlete',           emoji: '⚡', label: 'Athlete level',     sublabel: 'Twice-daily training or pro sport' },
];

export default function ActivityScreen({ navigation, route }) {
  const [selected, setSelected] = useState(null);
  const params = route.params || {};

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const nextScreen = params.goal === 'lose_weight' ? 'TargetSpeed' : 'Name';
    navigation.navigate(nextScreen, { ...params, activityLevel: selected });
  }

  return (
    <OnboardingScreen progress={6} total={8} onBack={() => navigation.goBack()}>
      <QuestionHeader
        question="How active are you?"
        subtitle="Be honest — this affects your calorie target the most."
      />
      {OPTIONS.map(o => (
        <OptionCard
          key={o.value}
          emoji={o.emoji}
          label={o.label}
          sublabel={o.sublabel}
          selected={selected === o.value}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            setSelected(o.value);
          }}
        />
      ))}
      <PrimaryButton label="Continue" onPress={handleNext} disabled={!selected} />
    </OnboardingScreen>
  );
}
