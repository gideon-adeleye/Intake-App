// ── LOG MEAL SCREEN ───────────────────────────────────────────────────────────
import { useState, useMemo, useRef, useEffect } from 'react';
import {
  View, Text, TextInput, FlatList,
  TouchableOpacity, StyleSheet, Animated, ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Radius } from '../../theme';
import useStore from '../../store';
import {
  getFoodDatabase, searchFoods, CATEGORIES,
  calculateServingNutrition,
} from '../../data/foods';

// ── FoodRow ───────────────────────────────────────────────────────────────────
function FoodRow({ food, isAdded, onAdd }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  if (!food || !food.id || !food.name || !food.per100g || !food.servings?.length) return null;

  const serving = food.servings?.[food.defaultServing ?? 0] ?? food.servings?.[0];

  function handlePress() {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.96, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1,    duration: 80, useNativeDriver: true }),
    ]).start();
    try { onAdd(); } catch (e) { console.warn('FoodRow onAdd error', e); }
  }

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[styles.foodRow, isAdded && styles.foodRowAdded]}
        onPress={handlePress}
        activeOpacity={0.8}
      >
        <View style={styles.foodInfo}>
          <Text style={styles.foodName} numberOfLines={1}>{food.name ?? ''}</Text>
          <Text style={styles.foodMeta}>
            {serving?.label ? `${serving.label} · ` : ''}{food.per100g?.cal ?? 0} kcal / 100g
          </Text>
        </View>
        <View style={[styles.addBtn, isAdded && styles.addBtnDone]}>
          <Ionicons name={isAdded ? 'checkmark' : 'add'} size={18} color="#fff" />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ── LogScreen ─────────────────────────────────────────────────────────────────
export default function LogScreen() {
  const insets         = useSafeAreaInsets();
  const region         = useStore(s => s.user.region) || 'NG';
  const addFoodEntry   = useStore(s => s.addFoodEntry);
  const todayLog       = useStore(s => s.todayLog);

  const [query,    setQuery]    = useState('');
  const [category, setCategory] = useState('all');
  const [added,    setAdded]    = useState(null); // id of most-recently-added food

  const database = useMemo(() => getFoodDatabase(region), [region]);
  const results  = useMemo(() => searchFoods(query, database, category), [query, database, category]);

  useEffect(() => {
    console.log(`[LogScreen] category=${category} results=${results.length}`);
  }, [category, results.length]);

  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 320, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 320, useNativeDriver: true }),
    ]).start();
  }, []);

  function handleAdd(food) {
    try {
      const servingIdx = food.defaultServing ?? 0;
      const nutrition = calculateServingNutrition(food, servingIdx);
      addFoodEntry({
        foodId:       food.id,
        name:         food.name,
        serving:      food.servings?.[servingIdx]?.grams ?? 100,
        servingLabel: food.servings?.[servingIdx]?.label ?? '100g',
        ...nutrition,
      });
      setAdded(food.id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setTimeout(() => setAdded(null), 1500);
    } catch (e) {
      console.warn('handleAdd error', e);
    }
  }

  const categoryKeys = Object.keys(CATEGORIES);

  return (
    <Animated.View
      style={[
        styles.container,
        { paddingTop: insets.top + 16, opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      {/* Header */}
      <Text style={styles.title}>Log Meal</Text>
      <Text style={styles.sub}>{todayLog.length} item{todayLog.length !== 1 ? 's' : ''} logged today</Text>

      {/* Search bar */}
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={16} color={Colors.light.textSubtle} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search foods…"
          placeholderTextColor={Colors.light.textSubtle}
          value={query}
          onChangeText={setQuery}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.clearBtn}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Category chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipScroll}
        contentContainerStyle={styles.chipRow}
      >
        {categoryKeys.map(key => {
          const cat    = CATEGORIES[key];
          const active = category === key;
          return (
            <TouchableOpacity
              key={key}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => setCategory(key)}
              activeOpacity={0.7}
            >
              <Text style={styles.chipEmoji}>{cat.emoji}</Text>
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Results */}
      <View style={styles.listWrap}>
        <FlatList
          data={results}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <FoodRow
              food={item}
              isAdded={added === item.id}
              onAdd={() => handleAdd(item)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              {query ? 'No foods matched your search.' : 'Start typing to search foods.'}
            </Text>
          }
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingHorizontal: Spacing.lg,
  },

  title: {
    fontFamily: 'PlusJakartaSans_700Bold',
    fontSize: 28,
    color: Colors.light.textPrimary,
    letterSpacing: -0.5,
  },
  sub: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 14,
    color: Colors.light.textMuted,
    marginTop: 2,
    marginBottom: Spacing.md,
  },

  // Search
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingHorizontal: Spacing.md,
    height: 48,
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  searchIcon:  { fontSize: 16 },
  searchInput: {
    flex: 1,
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 15,
    color: Colors.light.textPrimary,
  },
  clearBtn: {
    fontSize: 20,
    color: Colors.light.textMuted,
    lineHeight: 22,
  },

  // Category chips
  chipScroll: { flexGrow: 0, flexShrink: 0, marginHorizontal: -Spacing.lg, marginBottom: Spacing.md },
  chipRow:    { flexDirection: 'row', paddingHorizontal: Spacing.lg, gap: Spacing.sm, alignItems: 'center' },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 0,
    minWidth: 72,
    gap: 4,
    backgroundColor: Colors.light.surface,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipActive: {
    backgroundColor: Colors.coral,
    borderColor: Colors.coral,
  },
  chipEmoji: { fontSize: 13 },
  chipLabel: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 13,
    color: Colors.light.textMuted,
  },
  chipLabelActive: { color: '#fff' },

  // List
  listWrap:    { flex: 1 },
  listContent: { gap: Spacing.sm, paddingBottom: 40 },
  emptyText: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 14,
    color: Colors.light.textMuted,
    textAlign: 'center',
    paddingTop: Spacing.xl,
  },

  // Food row
  foodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  foodRowAdded: {
    borderColor: Colors.success,
    backgroundColor: '#F0FBF6',
  },
  foodInfo:  { flex: 1 },
  foodName:  { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 15, color: Colors.light.textPrimary },
  foodMeta:  { fontFamily: 'PlusJakartaSans_400Regular',  fontSize: 12, color: Colors.light.textMuted, marginTop: 2 },

  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.coral,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  addBtnDone:  { backgroundColor: Colors.success },
  addBtnText:  { fontSize: 18, color: '#fff', lineHeight: 20 },
});
