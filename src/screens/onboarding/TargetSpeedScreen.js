import React, { useState } from 'react';
import * as Haptics from 'expo-haptics';
import { OnboardingScreen, QuestionHeader, OptionCard, PrimaryButton } from '../../components/OnboardingComponents';

const OPTIONS = [
  { value: 'lose_slow',       emoji: '🐢', label: 'Slow & steady', sublabel: '~0.25kg per week · Small deficit, very sustainable' },
  { value: 'lose_balanced',   emoji: '⚖️', label: 'Balanced',      sublabel: '~0.5kg per week · Recommended for most people' },
  { value: 'lose_aggressive', emoji: '🚀', label: 'Accelerated',   sublabel: '~0.75kg per week · Requires more discipline' },
];

export default function TargetSpeedScreen({ navigation, route }) {
  const [selected, setSelected] = useState('lose_balanced');
  const params = route.params || {};

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('Name', { ...params, goalAdjustment: selected });
  }

  return (
    <OnboardingScreen progress={7} total={8} onBack={() => navigation.goBack()}>
      <QuestionHeader
        question="How fast do you want to lose weight?"
        subtitle="We never recommend more than 0.75kg/week for safe, lasting results."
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
      <PrimaryButton label="Continue" onPress={handleNext} />
    </OnboardingScreen>
  );
}
