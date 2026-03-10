import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Radius } from '../../theme';
import useStore from '../../store';

export default function DashboardScreen() {
  const insets  = useSafeAreaInsets();
  const user    = useStore(s => s.user);
  const targets = useStore(s => s.targets);
  const totals  = useStore(s => s.getTodayTotals());

  const greeting  = user.name ? `Good day, ${user.name}.` : 'Good day.';
  const remaining = (targets.targetCalories || 0) - totals.cal;
  const pct       = Math.min((totals.cal / (targets.targetCalories || 1)) * 100, 100);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.light.background }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.greeting}>{greeting}</Text>
      <Text style={styles.sub}>Here's your nutrition today.</Text>

      {/* Calorie card */}
      <View style={styles.calorieCard}>
        <Text style={styles.cardLabel}>CALORIES TODAY</Text>
        <Text style={styles.bigNum}>{totals.cal}</Text>
        <Text style={styles.cardSub}>of {targets.targetCalories} kcal goal</Text>

        {/* Progress bar */}
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${pct}%` }, remaining < 0 && styles.barOver]} />
        </View>

        <Text style={[styles.remaining, remaining < 0 && styles.over]}>
          {remaining >= 0
            ? `${remaining} kcal remaining`
            : `${Math.abs(remaining)} kcal over goal`}
        </Text>
      </View>

      {/* Macro pills */}
      <View style={styles.macroRow}>
        {[
          { label: 'Protein', val: totals.protein, target: targets.macros?.protein, color: Colors.info },
          { label: 'Carbs',   val: totals.carbs,   target: targets.macros?.carbs,   color: Colors.amber },
          { label: 'Fat',     val: totals.fat,      target: targets.macros?.fat,    color: Colors.coral },
        ].map(m => (
          <View key={m.label} style={[styles.macroPill, { borderTopColor: m.color }]}>
            <Text style={styles.macroVal}>{m.val}g</Text>
            <Text style={styles.macroName}>{m.label}</Text>
            <Text style={styles.macroTarget}>/ {m.target || 0}g</Text>
          </View>
        ))}
      </View>

      {/* Placeholder for log entries */}
      <View style={styles.logPlaceholder}>
        <Text style={styles.logPlaceholderText}>
          Tap "Log Meal" below to add your first entry.{'\n'}
          Full meal log and calorie ring coming in the next build session.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: Spacing.lg, paddingBottom: 40, gap: Spacing.lg },
  greeting: { fontFamily: 'Syne_700Bold', fontSize: 26, color: Colors.light.textPrimary, letterSpacing: -0.5 },
  sub: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 15, color: Colors.light.textMuted, marginTop: -8 },
  calorieCard: { backgroundColor: Colors.coral, borderRadius: Radius.xl, padding: Spacing.xl, alignItems: 'center', gap: 4 },
  cardLabel: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, color: 'rgba(255,255,255,0.75)', letterSpacing: 1 },
  bigNum: { fontFamily: 'Syne_800ExtraBold', fontSize: 72, color: '#fff', letterSpacing: -3, lineHeight: 76 },
  cardSub: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, color: 'rgba(255,255,255,0.7)' },
  barTrack: { width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 99, marginTop: 8, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: '#fff', borderRadius: 99 },
  barOver: { backgroundColor: '#FFD0C4' },
  remaining: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14, color: '#fff', marginTop: 4 },
  over: { color: '#FFD0C4' },
  macroRow: { flexDirection: 'row', gap: Spacing.sm },
  macroPill: { flex: 1, backgroundColor: Colors.light.surface, borderRadius: Radius.md, padding: Spacing.md, alignItems: 'center', borderWidth: 1, borderColor: Colors.light.border, borderTopWidth: 3 },
  macroVal: { fontFamily: 'Syne_700Bold', fontSize: 20, color: Colors.light.textPrimary },
  macroName: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, color: Colors.light.textMuted, marginTop: 2 },
  macroTarget: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 10, color: Colors.light.textSubtle },
  logPlaceholder: { backgroundColor: Colors.light.surface, borderRadius: Radius.lg, padding: Spacing.xl, borderWidth: 1, borderColor: Colors.light.border, borderStyle: 'dashed' },
  logPlaceholderText: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, color: Colors.light.textMuted, textAlign: 'center', lineHeight: 22 },
});
