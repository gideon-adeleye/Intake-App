// ── ONBOARDING SHARED COMPONENTS ─────────────────────────────────────────────
import React       from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, Radius } from '../theme';

const { width } = Dimensions.get('window');

// ── PROGRESS BAR ──────────────────────────────────────────────────────────────
export function OnboardingProgress({ current, total }) {
  return (
    <View style={styles.progressWrap}>
      {Array.from({ length: total }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.progressDot,
            i < current && styles.progressDotActive,
            i === current - 1 && styles.progressDotCurrent,
          ]}
        />
      ))}
    </View>
  );
}

// ── SCREEN WRAPPER ────────────────────────────────────────────────────────────
export function OnboardingScreen({ children, progress, total, onBack, style }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 }, style]}>
      {/* Top bar */}
      <View style={styles.topBar}>
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
        ) : <View style={styles.backBtn} />}

        {progress && total && (
          <OnboardingProgress current={progress} total={total} />
        )}

        <View style={styles.backBtn} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {children}
      </View>
    </View>
  );
}

// ── OPTION CARD ───────────────────────────────────────────────────────────────
export function OptionCard({ emoji, label, sublabel, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.optionCard, selected && styles.optionCardSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.optionLeft}>
        {emoji && <Text style={styles.optionEmoji}>{emoji}</Text>}
        <View>
          <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>
            {label}
          </Text>
          {sublabel && (
            <Text style={[styles.optionSublabel, selected && styles.optionSublabelSelected]}>
              {sublabel}
            </Text>
          )}
        </View>
      </View>
      <View style={[styles.optionRadio, selected && styles.optionRadioSelected]}>
        {selected && <View style={styles.optionRadioDot} />}
      </View>
    </TouchableOpacity>
  );
}

// ── PRIMARY BUTTON ────────────────────────────────────────────────────────────
export function PrimaryButton({ label, onPress, disabled, style }) {
  return (
    <TouchableOpacity
      style={[styles.primaryBtn, disabled && styles.primaryBtnDisabled, style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
    >
      <Text style={[styles.primaryBtnText, disabled && styles.primaryBtnTextDisabled]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

// ── QUESTION HEADER ───────────────────────────────────────────────────────────
export function QuestionHeader({ question, subtitle }) {
  return (
    <View style={styles.questionHeader}>
      <Text style={styles.question}>{question}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

// ── STYLES ────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingHorizontal: Spacing.lg,
  },
  topBar: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'space-between',
    marginBottom:   Spacing.xl,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 22,
    color:    Colors.light.textPrimary,
  },
  progressWrap: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  progressDot: {
    width:         6,
    height:        6,
    borderRadius:  99,
    backgroundColor: Colors.light.border,
  },
  progressDotActive: {
    backgroundColor: Colors.coral,
    opacity: 0.4,
  },
  progressDotCurrent: {
    width:  20,
    opacity: 1,
    backgroundColor: Colors.coral,
  },
  content: {
    flex: 1,
  },
  questionHeader: {
    marginBottom: Spacing.xl,
  },
  question: {
    ...Typography.heading1,
    color:        Colors.light.textPrimary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.light.textMuted,
    lineHeight: 22,
  },
  optionCard: {
    flexDirection:   'row',
    alignItems:      'center',
    justifyContent:  'space-between',
    backgroundColor: Colors.light.surface,
    borderWidth:     1.5,
    borderColor:     Colors.light.border,
    borderRadius:    Radius.lg,
    padding:         Spacing.md,
    marginBottom:    Spacing.sm,
  },
  optionCardSelected: {
    borderColor:     Colors.coral,
    backgroundColor: '#FFF1EE',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems:    'center',
    flex:          1,
    gap:           Spacing.md,
  },
  optionEmoji: {
    fontSize: 24,
  },
  optionLabel: {
    ...Typography.bodyLarge,
    color:       Colors.light.textPrimary,
    fontFamily:  'PlusJakartaSans_600SemiBold',
  },
  optionLabelSelected: {
    color: Colors.coral,
  },
  optionSublabel: {
    ...Typography.bodySmall,
    color:      Colors.light.textMuted,
    marginTop:  2,
  },
  optionSublabelSelected: {
    color: Colors.coralDark,
    opacity: 0.7,
  },
  optionRadio: {
    width:         22,
    height:        22,
    borderRadius:  11,
    borderWidth:   2,
    borderColor:   Colors.light.border,
    alignItems:    'center',
    justifyContent: 'center',
    flexShrink:    0,
  },
  optionRadioSelected: {
    borderColor: Colors.coral,
  },
  optionRadioDot: {
    width:         10,
    height:        10,
    borderRadius:  5,
    backgroundColor: Colors.coral,
  },
  primaryBtn: {
    backgroundColor: Colors.coral,
    borderRadius:    Radius.lg,
    paddingVertical: Spacing.md + 2,
    alignItems:      'center',
    marginTop:       Spacing.lg,
  },
  primaryBtnDisabled: {
    backgroundColor: Colors.light.border,
  },
  primaryBtnText: {
    ...Typography.bodyLarge,
    fontFamily: 'PlusJakartaSans_700Bold',
    color:      '#FFFFFF',
    fontSize:   16,
  },
  primaryBtnTextDisabled: {
    color: Colors.light.textMuted,
  },
});
