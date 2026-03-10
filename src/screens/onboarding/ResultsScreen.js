import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Radius } from '../../theme';
import useStore from '../../store';

export default function ResultsScreen({ navigation, route }) {
  const params  = route.params || {};
  const targets = params.targets || {};
  const macros  = targets.macros || {};
  const insets  = useSafeAreaInsets();
  const completeOnboarding = useStore(s => s.completeOnboarding);
  const name = params.name ? `, ${params.name}` : '';

  async function handleStart() {
    await completeOnboarding(params);
    navigation.replace('MainApp');
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.light.background }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 32 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Your daily targets{name}.</Text>
      <Text style={styles.subtitle}>
        Calculated using the Mifflin-St Jeor formula — the most accurate method available.
      </Text>

      <View style={styles.calorieCard}>
        <Text style={styles.calorieLabel}>DAILY CALORIE GOAL</Text>
        <Text style={styles.calorieNum}>{targets.targetCalories}</Text>
        <Text style={styles.calorieUnit}>kcal / day</Text>
        {targets.weeklyChange > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>~{targets.weeklyChange}kg/week change</Text>
          </View>
        )}
      </View>

      <View style={styles.macrosCard}>
        <Text style={styles.macrosTitle}>MACRO BREAKDOWN</Text>
        <MacroRow label="Protein" grams={macros.protein} color={Colors.info}    cal={macros.protein * 4} />
        <MacroRow label="Carbs"   grams={macros.carbs}   color={Colors.amber}   cal={macros.carbs   * 4} />
        <MacroRow label="Fat"     grams={macros.fat}     color={Colors.coral}   cal={macros.fat     * 9} />
        <MacroRow label="Fiber"   grams={macros.fiber}   color={Colors.success} />
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>MAINTENANCE CALORIES</Text>
        <Text style={styles.infoValue}>{targets.tdee} kcal</Text>
        <Text style={styles.infoSub}>BMR: {targets.bmr} kcal · before activity</Text>
      </View>

      <TouchableOpacity style={styles.cta} onPress={handleStart} activeOpacity={0.85}>
        <Text style={styles.ctaText}>Start tracking →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function MacroRow({ label, grams, color, cal }) {
  return (
    <View style={styles.macroRow}>
      <View style={[styles.macroDot, { backgroundColor: color }]} />
      <Text style={styles.macroLabel}>{label}</Text>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={styles.macroGrams}>{grams}g</Text>
        {cal != null && <Text style={styles.macroCal}>{cal} kcal</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: Spacing.lg, gap: Spacing.lg },
  title: { fontFamily: 'Syne_700Bold', fontSize: 32, color: Colors.light.textPrimary, marginBottom: 8, letterSpacing: -0.5 },
  subtitle: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, color: Colors.light.textMuted, lineHeight: 20 },
  calorieCard: { backgroundColor: Colors.coral, borderRadius: Radius.xl, padding: Spacing.xl, alignItems: 'center', gap: 4 },
  calorieLabel: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, color: 'rgba(255,255,255,0.75)', letterSpacing: 1 },
  calorieNum: { fontFamily: 'Syne_800ExtraBold', fontSize: 72, color: '#fff', letterSpacing: -3, lineHeight: 76 },
  calorieUnit: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 16, color: 'rgba(255,255,255,0.7)' },
  badge: { marginTop: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: Radius.full, paddingVertical: 4, paddingHorizontal: Spacing.md },
  badgeText: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12, color: '#fff' },
  macrosCard: { backgroundColor: Colors.light.surface, borderRadius: Radius.xl, padding: Spacing.lg, gap: Spacing.md, borderWidth: 1, borderColor: Colors.light.border },
  macrosTitle: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 11, color: Colors.light.textMuted, letterSpacing: 0.8, marginBottom: 4 },
  macroRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  macroDot: { width: 10, height: 10, borderRadius: 5 },
  macroLabel: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 15, color: Colors.light.textPrimary, flex: 1 },
  macroGrams: { fontFamily: 'Syne_700Bold', fontSize: 16, color: Colors.light.textPrimary },
  macroCal: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: Colors.light.textMuted },
  infoCard: { backgroundColor: Colors.light.surface2, borderRadius: Radius.lg, padding: Spacing.md, gap: 4 },
  infoLabel: { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, color: Colors.light.textMuted, letterSpacing: 0.5 },
  infoValue: { fontFamily: 'Syne_700Bold', fontSize: 22, color: Colors.light.textPrimary, letterSpacing: -0.5 },
  infoSub: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: Colors.light.textMuted },
  cta: { backgroundColor: Colors.light.textPrimary, borderRadius: Radius.lg, paddingVertical: Spacing.md + 4, alignItems: 'center' },
  ctaText: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 17, color: Colors.light.background },
});
