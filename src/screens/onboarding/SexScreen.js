import React, { useState } from 'react';
import * as Haptics from 'expo-haptics';
import { OnboardingScreen, QuestionHeader, OptionCard, PrimaryButton } from '../../components/OnboardingComponents';

const OPTIONS = [
  { value: 'male',   emoji: '👨', label: 'Male' },
  { value: 'female', emoji: '👩', label: 'Female' },
  { value: 'other',  emoji: '🧑', label: 'Prefer not to say' },
];

export default function SexScreen({ navigation, route }) {
  const [selected, setSelected] = useState(null);
  const params = route.params || {};

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate('Age', { ...params, sex: selected });
  }

  return (
    <OnboardingScreen progress={2} total={8} onBack={() => navigation.goBack()}>
      <QuestionHeader
        question="Which best describes you?"
        subtitle="Used to calculate your metabolism accurately."
      />
      {OPTIONS.map(o => (
        <OptionCard
          key={o.value}
          emoji={o.emoji}
          label={o.label}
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
