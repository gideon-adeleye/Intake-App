import { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Alert, Modal, TextInput, KeyboardAvoidingView, Platform, Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Colors, Spacing, Radius } from '../../theme';
import useStore from '../../store';
import { ACTIVITY_MULTIPLIERS, GOAL_ADJUSTMENTS } from '../../utils/calculations';

// ── Constants ──────────────────────────────────────────────────────────────────

const GOAL_OPTIONS = [
  { value: 'lose_weight',  label: 'Lose weight',     sub: 'Calorie deficit' },
  { value: 'maintain',     label: 'Maintain weight', sub: 'Stay at TDEE' },
  { value: 'build_muscle', label: 'Build muscle',    sub: 'Calorie surplus' },
  { value: 'mindful',      label: 'Eat mindfully',   sub: 'No strict targets' },
];

const SEX_OPTIONS = [
  { value: 'male',   label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other',  label: 'Other / Prefer not to say' },
];

const ACTIVITY_OPTIONS = Object.entries(ACTIVITY_MULTIPLIERS).map(([value, { label }]) => ({ value, label }));

function getPaceOptions(goal) {
  if (goal === 'lose_weight') {
    return ['lose_slow', 'lose_balanced', 'lose_aggressive'].map(k => ({
      value: k,
      label: GOAL_ADJUSTMENTS[k].label,
      sub:   `${Math.abs(GOAL_ADJUSTMENTS[k].weeklyKg)} kg/wk`,
    }));
  }
  if (goal === 'build_muscle') {
    return ['gain_lean', 'gain_standard'].map(k => ({
      value: k,
      label: GOAL_ADJUSTMENTS[k].label,
      sub:   `+${GOAL_ADJUSTMENTS[k].weeklyKg} kg/wk`,
    }));
  }
  return [];
}

function getFieldConfig(field, goal) {
  switch (field) {
    case 'goal':          return { label: 'Goal',          type: 'choice', options: GOAL_OPTIONS };
    case 'activityLevel': return { label: 'Activity level', type: 'choice', options: ACTIVITY_OPTIONS };
    case 'sex':           return { label: 'Biological sex', type: 'choice', options: SEX_OPTIONS };
    case 'goalAdjustment':return { label: 'Target pace',   type: 'choice', options: getPaceOptions(goal) };
    case 'age':           return { label: 'Age',     type: 'number', suffix: 'years', min: 10,  max: 110, integer: true, placeholder: 'e.g. 25' };
    case 'weightKg':      return { label: 'Weight',  type: 'number', suffix: 'kg',    min: 30,  max: 300, integer: false, placeholder: 'e.g. 70' };
    case 'heightCm':      return { label: 'Height',  type: 'number', suffix: 'cm',    min: 100, max: 250, integer: true,  placeholder: 'e.g. 170' };
    default:              return { label: field, type: 'number', placeholder: '' };
  }
}

// ── EditModal ──────────────────────────────────────────────────────────────────

function EditModal({ visible, field, currentValue, goal, onSave, onClose }) {
  const insets = useSafeAreaInsets();
  const [localValue, setLocalValue] = useState('');
  const config = field ? getFieldConfig(field, goal) : null;

  useEffect(() => {
    if (visible && currentValue != null) {
      setLocalValue(String(currentValue));
    }
  }, [visible, currentValue]);

  if (!config) return null;

  function handleChoicePick(value) {
    Haptics.selectionAsync();
    onSave(value);
  }

  function handleNumberSave() {
    const parsed = config.integer ? parseInt(localValue, 10) : parseFloat(localValue);
    if (isNaN(parsed) || parsed < config.min || parsed > config.max) {
      Alert.alert('Invalid value', `Please enter a number between ${config.min} and ${config.max}.`);
      return;
    }
    onSave(parsed);
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Pressable style={styles.modalOverlay} onPress={onClose} />
        <View style={[styles.modalSheet, { paddingBottom: insets.bottom + 24 }]}>
          <View style={styles.modalHandle} />
          <Text style={styles.modalTitle}>{config.label}</Text>

          {config.type === 'choice' ? (
            <ScrollView bounces={false} style={{ maxHeight: 320 }}>
              {config.options.map(opt => {
                const active = localValue === opt.value;
                return (
                  <TouchableOpacity
                    key={opt.value}
                    style={[styles.optionRow, active && styles.optionRowActive]}
                    onPress={() => handleChoicePick(opt.value)}
                    activeOpacity={0.7}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>
                        {opt.label}
                      </Text>
                      {opt.sub ? (
                        <Text style={styles.optionSub}>{opt.sub}</Text>
                      ) : null}
                    </View>
                    {active && <Ionicons name="checkmark-circle" size={20} color={Colors.coral} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          ) : (
            <View style={{ gap: Spacing.md }}>
              <View style={styles.inputWrap}>
                <TextInput
                  style={styles.input}
                  value={localValue}
                  onChangeText={setLocalValue}
                  keyboardType="numeric"
                  placeholder={config.placeholder}
                  placeholderTextColor={Colors.light.textSubtle}
                  returnKeyType="done"
                  onSubmitEditing={handleNumberSave}
                  autoFocus
                />
                {config.suffix ? (
                  <Text style={styles.inputSuffix}>{config.suffix}</Text>
                ) : null}
              </View>
              <TouchableOpacity style={styles.saveBtn} onPress={handleNumberSave} activeOpacity={0.8}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={styles.cancelBtn} onPress={onClose} activeOpacity={0.7}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function SettingRow({ label, value, onPress, danger }) {
  return (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.7}>
      <Text style={[styles.settingLabel, danger && styles.dangerText]}>{label}</Text>
      {value != null && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Text style={styles.settingValue}>{value}</Text>
          <Ionicons name="chevron-forward" size={16} color={Colors.light.textMuted} />
        </View>
      )}
    </TouchableOpacity>
  );
}

function SectionHeader({ title }) {
  return <Text style={styles.sectionHeader}>{title}</Text>;
}

// ── ProfileScreen ──────────────────────────────────────────────────────────────

export default function ProfileScreen() {
  const insets       = useSafeAreaInsets();
  const user         = useStore(s => s.user) || {};
  const targets      = useStore(s => s.targets) || {};
  const resetAll     = useStore(s => s.resetAll);
  const updateProfile = useStore(s => s.updateProfile);

  const [editField, setEditField] = useState(null);

  const goalLabels = {
    lose_weight:  'Lose weight',
    maintain:     'Maintain weight',
    build_muscle: 'Build muscle',
    mindful:      'Eat mindfully',
  };

  const activityLabels = {
    sedentary:         'Mostly sitting',
    lightly_active:    'Lightly active',
    moderately_active: 'Moderately active',
    very_active:       'Very active',
    athlete:           'Athlete level',
  };

  const paceLabels = {
    lose_slow:       'Slow & steady',
    lose_balanced:   'Balanced',
    lose_aggressive: 'Accelerated',
    maintain:        'Maintain',
    gain_lean:       'Lean gain',
    gain_standard:   'Standard gain',
  };

  function openEdit(field) {
    Haptics.selectionAsync();
    setEditField(field);
  }

  function handleSave(newValue) {
    const updates = { [editField]: newValue };

    // If goal changes, reset goalAdjustment to a sensible default
    if (editField === 'goal') {
      if (newValue === 'lose_weight')  updates.goalAdjustment = 'lose_balanced';
      else if (newValue === 'build_muscle') updates.goalAdjustment = 'gain_lean';
      else updates.goalAdjustment = 'maintain';
    }

    updateProfile(updates);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setEditField(null);
  }

  function handleReset() {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    Alert.alert(
      'Reset all data?',
      "This will delete all your logs, history, and settings. You'll go through onboarding again.",
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset', style: 'destructive', onPress: () => resetAll() },
      ]
    );
  }

  const showPace = user.goal === 'lose_weight' || user.goal === 'build_muscle';

  return (
    <>
      <ScrollView
        style={{ flex: 1, backgroundColor: Colors.light.background }}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.sub}>{user.name ? `Hi, ${user.name}` : 'Your settings & stats.'}</Text>

        {/* Calorie summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNum}>{targets.targetCalories || '—'}</Text>
              <Text style={styles.summaryLabel}>Daily goal</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNum}>{targets.bmr || '—'}</Text>
              <Text style={styles.summaryLabel}>BMR</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryNum}>{targets.tdee || '—'}</Text>
              <Text style={styles.summaryLabel}>TDEE</Text>
            </View>
          </View>
          {targets.macros && (
            <View style={styles.macroRow}>
              {[
                { label: 'Protein', val: targets.macros.protein, color: Colors.info },
                { label: 'Carbs',   val: targets.macros.carbs,   color: Colors.amber },
                { label: 'Fat',     val: targets.macros.fat,     color: Colors.coral },
                { label: 'Fiber',   val: targets.macros.fiber,   color: Colors.success },
              ].map(m => (
                <View key={m.label} style={styles.macroPill}>
                  <View style={[styles.macroDot, { backgroundColor: m.color }]} />
                  <Text style={styles.macroVal}>{m.val}g</Text>
                  <Text style={styles.macroLabel}>{m.label}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        {/* Your stats */}
        <SectionHeader title="YOUR STATS" />
        <View style={styles.card}>
          <SettingRow
            label="Goal"
            value={goalLabels[user.goal] || '—'}
            onPress={() => openEdit('goal')}
          />
          <SettingRow
            label="Activity"
            value={activityLabels[user.activityLevel] || '—'}
            onPress={() => openEdit('activityLevel')}
          />
          {showPace && (
            <SettingRow
              label="Target pace"
              value={paceLabels[user.goalAdjustment] || '—'}
              onPress={() => openEdit('goalAdjustment')}
            />
          )}
          <SettingRow
            label="Age"
            value={user.age ? `${user.age} yrs` : '—'}
            onPress={() => openEdit('age')}
          />
          <SettingRow
            label="Weight"
            value={user.weightKg ? `${user.weightKg} kg` : '—'}
            onPress={() => openEdit('weightKg')}
          />
          <SettingRow
            label="Height"
            value={user.heightCm ? `${user.heightCm} cm` : '—'}
            onPress={() => openEdit('heightCm')}
          />
          <SettingRow
            label="Sex"
            value={user.sex ? (user.sex.charAt(0).toUpperCase() + user.sex.slice(1)) : '—'}
            onPress={() => openEdit('sex')}
          />
        </View>

        {/* About */}
        <SectionHeader title="ABOUT" />
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Calorie method</Text>
            <Text style={styles.aboutValue}>Mifflin-St Jeor</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Food database</Text>
            <Text style={styles.aboutValue}>Nigerian + Global</Text>
          </View>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutLabel}>Version</Text>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>
        </View>

        {/* Data */}
        <SectionHeader title="DATA" />
        <View style={styles.card}>
          <SettingRow label="Reset all data" onPress={handleReset} danger />
        </View>

        <Text style={styles.footer}>intake · Built for the way you eat</Text>
      </ScrollView>

      <EditModal
        visible={editField !== null}
        field={editField}
        currentValue={editField ? user[editField] : null}
        goal={user.goal}
        onSave={handleSave}
        onClose={() => setEditField(null)}
      />
    </>
  );
}

// ── Styles ─────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  content: { paddingHorizontal: Spacing.lg, paddingBottom: 40, gap: Spacing.md },
  title: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 28, color: Colors.light.textPrimary, letterSpacing: -0.5 },
  sub:   { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 15, color: Colors.light.textMuted, marginTop: -4 },

  summaryCard: {
    backgroundColor: Colors.coral,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  summaryRow:    { flexDirection: 'row', alignItems: 'center' },
  summaryItem:   { flex: 1, alignItems: 'center', gap: 4 },
  summaryDivider:{ width: 1, height: 36, backgroundColor: 'rgba(255,255,255,0.3)' },
  summaryNum:    { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 22, color: '#fff', letterSpacing: -0.5 },
  summaryLabel:  { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: 'rgba(255,255,255,0.75)' },

  macroRow: { flexDirection: 'row', gap: Spacing.sm },
  macroPill: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: Radius.md,
    padding: Spacing.sm,
    alignItems: 'center',
    gap: 2,
  },
  macroDot:   { width: 8, height: 8, borderRadius: 4 },
  macroVal:   { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 13, color: '#fff' },
  macroLabel: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 10, color: 'rgba(255,255,255,0.7)' },

  sectionHeader: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 11,
    color: Colors.light.textMuted,
    letterSpacing: 0.8,
    marginTop: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.light.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.light.border,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  settingLabel: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 15, color: Colors.light.textPrimary },
  settingValue: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, color: Colors.light.textMuted },
  dangerText:   { color: Colors.danger },

  aboutRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  aboutLabel: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, color: Colors.light.textMuted },
  aboutValue: { fontFamily: 'PlusJakartaSans_500Medium',  fontSize: 14, color: Colors.light.textPrimary },

  footer: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 13,
    color: Colors.light.textSubtle,
    textAlign: 'center',
    paddingVertical: Spacing.lg,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalSheet: {
    backgroundColor: Colors.light.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: Spacing.lg,
    paddingTop: 12,
    gap: Spacing.md,
  },
  modalHandle: {
    width: 36,
    height: 4,
    backgroundColor: Colors.light.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 4,
  },
  modalTitle: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 18,
    color: Colors.light.textPrimary,
    marginBottom: 4,
  },

  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    gap: Spacing.sm,
    marginBottom: 4,
  },
  optionRowActive: { backgroundColor: '#FFF2EF' },
  optionLabel:     { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 15, color: Colors.light.textPrimary },
  optionLabelActive: { color: Colors.coral },
  optionSub:       { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: Colors.light.textMuted, marginTop: 2 },

  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingHorizontal: Spacing.md,
    height: 52,
    gap: Spacing.sm,
  },
  input: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 18,
    color: Colors.light.textPrimary,
  },
  inputSuffix: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 14,
    color: Colors.light.textMuted,
  },

  saveBtn: {
    backgroundColor: Colors.coral,
    borderRadius: Radius.lg,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 16,
    color: '#fff',
  },

  cancelBtn: {
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  cancelBtnText: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 15,
    color: Colors.light.textMuted,
  },
});
