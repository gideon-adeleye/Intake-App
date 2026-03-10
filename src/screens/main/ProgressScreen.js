import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Radius } from '../../theme';
import useStore from '../../store';

function getStreak(history) {
  if (!history || history.length === 0) return 0;
  let streak = 0;
  const sorted = [...history].sort((a, b) => new Date(b.date) - new Date(a.date));
  for (let i = 0; i < sorted.length; i++) {
    const d = new Date(sorted[i].date);
    const expected = new Date();
    expected.setDate(expected.getDate() - i);
    if (d.toDateString() === expected.toDateString()) streak++;
    else break;
  }
  return streak;
}

function WeekBar({ day, cal, target, isToday }) {
  const pct = target ? Math.min((cal / target) * 100, 100) : 0;
  const met = cal >= target * 0.9 && cal <= target * 1.1;
  return (
    <View style={styles.weekBarWrap}>
      <Text style={styles.weekBarPct}>{cal > 0 ? `${Math.round(pct)}%` : ''}</Text>
      <View style={styles.weekBarTrack}>
        <View style={[styles.weekBarFill, { height: `${pct}%` }, met && styles.weekBarMet, isToday && styles.weekBarToday]} />
      </View>
      <Text style={[styles.weekBarLabel, isToday && styles.weekBarLabelToday]}>{day}</Text>
    </View>
  );
}

function MacroProgressBar({ label, current, target, color }) {
  const pct  = target ? Math.min((current / target) * 100, 100) : 0;
  const over = current > target && target > 0;
  return (
    <View style={styles.macroBarRow}>
      <View style={styles.macroBarHeader}>
        <Text style={styles.macroBarLabel}>{label}</Text>
        <Text style={styles.macroBarValue}>
          <Text style={{ color }}>{Math.round(current)}g</Text>
          <Text style={styles.macroBarTarget}> / {target}g</Text>
        </Text>
      </View>
      <View style={styles.macroBarTrack}>
        <View style={[styles.macroBarFill, { width: `${pct}%`, backgroundColor: color }, over && styles.macroBarOver]} />
      </View>
      <Text style={[styles.macroBarPct, { color: over ? Colors.danger : Colors.light.textSubtle }]}>
        {Math.round(pct)}%{over ? ' — over goal' : ' of goal'}
      </Text>
    </View>
  );
}

export default function ProgressScreen() {
  const insets         = useSafeAreaInsets();
  const history = useStore(s => s.history) || [];
  const targets = useStore(s => s.targets) || {};
  const totals  = useStore(s => s.getTodayTotals());

  const streak   = getStreak(history);
  const days     = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayIdx = (new Date().getDay() + 6) % 7;

  const weekData = days.map((day, i) => {
    const diff = i - todayIdx;
    const d    = new Date();
    d.setDate(d.getDate() + diff);
    if (i === todayIdx) return { day, cal: totals.cal, isToday: true };
    const entry = history.find(h => new Date(h.date).toDateString() === d.toDateString());
    return { day, cal: entry?.cal || 0, isToday: false };
  });

  const avgCal    = history.length > 0
    ? Math.round(history.slice(-7).reduce((s, h) => s + h.cal, 0) / Math.min(history.length, 7))
    : 0;
  const calPct    = targets.targetCalories ? Math.min(Math.round((totals.cal / targets.targetCalories) * 100), 100) : 0;
  const remaining = (targets.targetCalories || 0) - totals.cal;
  const macros    = targets.macros || {};
  const bestDay   = weekData.reduce((best, d) => d.cal > (best?.cal || 0) ? d : best, null);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: Colors.light.background }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Progress</Text>
      <Text style={styles.sub}>Your nutrition at a glance.</Text>

      <View style={styles.streakCard}>
        <View style={styles.streakItem}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Text style={styles.streakNum}>{streak}</Text>
            <Ionicons name="flame" size={16} color="#fff" />
          </View>
          <Text style={styles.streakLabel}>day streak</Text>
        </View>
        <View style={styles.streakDivider} />
        <View style={styles.streakItem}>
          <Text style={styles.streakNum}>{avgCal || '—'}</Text>
          <Text style={styles.streakLabel}>avg kcal / day</Text>
        </View>
        <View style={styles.streakDivider} />
        <View style={styles.streakItem}>
          <Text style={styles.streakNum}>{history.length}</Text>
          <Text style={styles.streakLabel}>days logged</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>TODAY'S CALORIES</Text>
        <View style={styles.calRow}>
          <View>
            <Text style={styles.calNum}>{Math.round(totals.cal)}</Text>
            <Text style={styles.calGoal}>of {targets.targetCalories || 0} kcal goal</Text>
          </View>
          <View style={{ alignItems: 'flex-end', gap: 4 }}>
            <Text style={[styles.calRemaining, remaining < 0 && { color: Colors.danger }]}>
              {remaining >= 0 ? `${Math.round(remaining)} kcal left` : `${Math.round(Math.abs(remaining))} over`}
            </Text>
            <Text style={styles.calPct}>{calPct}% of goal</Text>
          </View>
        </View>
        <View style={styles.calorieBarTrack}>
          <View style={[styles.calorieBarFill, { width: `${calPct}%` }, remaining < 0 && { backgroundColor: Colors.danger }]} />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>TODAY'S MACROS</Text>
        <MacroProgressBar label="Protein" current={totals.protein || 0} target={macros.protein || 0} color={Colors.info} />
        <MacroProgressBar label="Carbs"   current={totals.carbs   || 0} target={macros.carbs   || 0} color={Colors.amber} />
        <MacroProgressBar label="Fat"     current={totals.fat     || 0} target={macros.fat     || 0} color={Colors.coral} />
        <MacroProgressBar label="Fiber"   current={totals.fiber   || 0} target={macros.fiber   || 0} color={Colors.success} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>THIS WEEK</Text>
        <View style={styles.weekChart}>
          {weekData.map((d, i) => (
            <WeekBar key={i} day={d.day} cal={d.cal} target={targets.targetCalories || 2000} isToday={d.isToday} />
          ))}
        </View>
        <View style={styles.chartLegend}>
          <View style={[styles.legendDot, { backgroundColor: Colors.coral }]} />
          <Text style={styles.legendText}>Today</Text>
          <View style={[styles.legendDot, { backgroundColor: Colors.success, marginLeft: 12 }]} />
          <Text style={styles.legendText}>On target (±10%)</Text>
          {bestDay && bestDay.cal > 0 && (
            <Text style={styles.legendBest}> · Best: {bestDay.day} ({Math.round(bestDay.cal)} kcal)</Text>
          )}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>RECENT DAYS</Text>
        {history.length === 0 ? (
          <Text style={styles.emptyText}>Log meals to see your history here.</Text>
        ) : (
          [...history].reverse().slice(0, 14).map((h, i) => {
            const d        = new Date(h.date);
            const label    = d.toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' });
            const pct      = Math.round((h.cal / (targets.targetCalories || 1)) * 100);
            const onTarget = pct >= 90 && pct <= 110;
            const over     = pct > 110;
            return (
              <View key={i} style={styles.historyRow}>
                <Text style={styles.historyDate}>{label}</Text>
                <View style={styles.historyBarTrack}>
                  <View style={[styles.historyBarFill, { width: `${Math.min(pct, 100)}%` }, onTarget && styles.historyBarMet, over && styles.historyBarOver]} />
                </View>
                <Text style={styles.historyCal}>{h.cal} kcal</Text>
              </View>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: Spacing.lg, paddingBottom: 40, gap: Spacing.lg },
  title:   { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 28, color: Colors.light.textPrimary, letterSpacing: -0.5 },
  sub:     { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 15, color: Colors.light.textMuted, marginTop: -8 },

  streakCard:    { backgroundColor: Colors.coral, borderRadius: Radius.xl, padding: Spacing.xl, flexDirection: 'row', alignItems: 'center' },
  streakItem:    { flex: 1, alignItems: 'center', gap: 4 },
  streakDivider: { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.3)' },
  streakNum:     { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 32, color: '#fff', letterSpacing: -1 },
  streakLabel:   { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: 'rgba(255,255,255,0.8)', textAlign: 'center' },

  card:      { backgroundColor: Colors.light.surface, borderRadius: Radius.xl, padding: Spacing.lg, borderWidth: 1, borderColor: Colors.light.border, gap: Spacing.md },
  cardTitle: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 11, color: Colors.light.textMuted, letterSpacing: 0.8 },

  calRow:          { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  calNum:          { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 36, color: Colors.light.textPrimary, letterSpacing: -1 },
  calGoal:         { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, color: Colors.light.textMuted },
  calRemaining:    { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 14, color: Colors.coral },
  calPct:          { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: Colors.light.textMuted },
  calorieBarTrack: { height: 8, backgroundColor: Colors.light.surface2, borderRadius: 99, overflow: 'hidden' },
  calorieBarFill:  { height: '100%', backgroundColor: Colors.coral, borderRadius: 99 },

  macroBarRow:    { gap: 5 },
  macroBarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  macroBarLabel:  { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 13, color: Colors.light.textPrimary },
  macroBarValue:  { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 13 },
  macroBarTarget: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: Colors.light.textMuted },
  macroBarTrack:  { height: 6, backgroundColor: Colors.light.surface2, borderRadius: 99, overflow: 'hidden' },
  macroBarFill:   { height: '100%', borderRadius: 99 },
  macroBarOver:   { opacity: 0.6 },
  macroBarPct:    { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, textAlign: 'right' },

  weekChart:         { flexDirection: 'row', height: 130, alignItems: 'flex-end', gap: Spacing.sm },
  weekBarWrap:       { flex: 1, alignItems: 'center', gap: 4 },
  weekBarPct:        { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 9, color: Colors.light.textSubtle, height: 12 },
  weekBarTrack:      { width: '100%', height: 100, backgroundColor: Colors.light.surface2, borderRadius: Radius.sm, justifyContent: 'flex-end', overflow: 'hidden' },
  weekBarFill:       { width: '100%', backgroundColor: Colors.light.textSubtle, borderRadius: Radius.sm },
  weekBarMet:        { backgroundColor: Colors.success },
  weekBarToday:      { backgroundColor: Colors.coral },
  weekBarLabel:      { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 11, color: Colors.light.textMuted },
  weekBarLabelToday: { fontFamily: 'PlusJakartaSans_600SemiBold', color: Colors.coral },

  chartLegend: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  legendDot:   { width: 8, height: 8, borderRadius: 4 },
  legendText:  { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: Colors.light.textMuted },
  legendBest:  { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: Colors.light.textMuted },

  historyRow:      { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  historyDate:     { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 12, color: Colors.light.textMuted, width: 80 },
  historyBarTrack: { flex: 1, height: 6, backgroundColor: Colors.light.surface2, borderRadius: 99, overflow: 'hidden' },
  historyBarFill:  { height: '100%', backgroundColor: Colors.light.textSubtle, borderRadius: 99 },
  historyBarMet:   { backgroundColor: Colors.success },
  historyBarOver:  { backgroundColor: Colors.danger },
  historyCal:      { fontFamily: 'PlusJakartaSans_500Medium', fontSize: 12, color: Colors.light.textPrimary, width: 70, textAlign: 'right' },
  emptyText:       { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 14, color: Colors.light.textMuted, textAlign: 'center', paddingVertical: Spacing.lg },
});
