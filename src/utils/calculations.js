// ── INTAKE CALCULATION ENGINE ─────────────────────────────────────────────────
// Implements Mifflin-St Jeor BMR formula with TDEE and macro distribution.
// This is the scientific core of the app — never change formulas without
// updating the UI copy that references them.

// ── CONSTANTS ─────────────────────────────────────────────────────────────────
export const ACTIVITY_MULTIPLIERS = {
  sedentary:         { label: 'Mostly sitting',     multiplier: 1.2   },
  lightly_active:    { label: 'Lightly active',     multiplier: 1.375 },
  moderately_active: { label: 'Moderately active',  multiplier: 1.55  },
  very_active:       { label: 'Very active',         multiplier: 1.725 },
  athlete:           { label: 'Athlete level',       multiplier: 1.9   },
};

export const GOAL_ADJUSTMENTS = {
  lose_slow:        { label: 'Slow & steady',   deficit: -250,  weeklyKg: 0.25 },
  lose_balanced:    { label: 'Balanced',         deficit: -500,  weeklyKg: 0.5  },
  lose_aggressive:  { label: 'Accelerated',      deficit: -750,  weeklyKg: 0.75 },
  maintain:         { label: 'Maintain weight',  deficit: 0,     weeklyKg: 0    },
  gain_lean:        { label: 'Lean gain',         deficit: 250,   weeklyKg: 0.25 },
  gain_standard:    { label: 'Standard gain',    deficit: 400,   weeklyKg: 0.4  },
};

export const CALORIE_FLOORS = {
  male:   1500,
  female: 1200,
  other:  1350, // average of male/female
};

export const PROTEIN_RATIOS = {
  // grams per kg of bodyweight
  lose:     { min: 2.0, max: 2.2 },
  maintain: { min: 1.6, max: 1.8 },
  gain:     { min: 1.8, max: 2.0 },
};

export const FAT_PERCENTAGE = 0.25; // 25% of total calories from fat

// ── BMR CALCULATION ───────────────────────────────────────────────────────────
/**
 * Calculate Basal Metabolic Rate using Mifflin-St Jeor formula.
 * @param {number} weightKg
 * @param {number} heightCm
 * @param {number} age
 * @param {string} sex - 'male' | 'female' | 'other'
 * @returns {number} BMR in kcal/day
 */
export function calculateBMR(weightKg, heightCm, age, sex) {
  const base = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
  if (sex === 'male')   return Math.round(base + 5);
  if (sex === 'female') return Math.round(base - 161);
  // 'other' or 'prefer_not_to_say' — use average
  return Math.round(((base + 5) + (base - 161)) / 2);
}

// ── TDEE CALCULATION ──────────────────────────────────────────────────────────
/**
 * Calculate Total Daily Energy Expenditure.
 * @param {number} bmr
 * @param {string} activityLevel - key from ACTIVITY_MULTIPLIERS
 * @returns {number} TDEE in kcal/day
 */
export function calculateTDEE(bmr, activityLevel) {
  const multiplier = ACTIVITY_MULTIPLIERS[activityLevel]?.multiplier || 1.2;
  return Math.round(bmr * multiplier);
}

// ── GOAL CALORIES ─────────────────────────────────────────────────────────────
/**
 * Calculate target calories based on goal and adjustment.
 * Applies safety floor.
 * @param {number} tdee
 * @param {string} goalAdjustment - key from GOAL_ADJUSTMENTS
 * @param {string} sex - for safety floor
 * @returns {number} target calories
 */
export function calculateGoalCalories(tdee, goalAdjustment, sex) {
  const adjustment = GOAL_ADJUSTMENTS[goalAdjustment]?.deficit || 0;
  const raw        = tdee + adjustment;
  const floor      = CALORIE_FLOORS[sex] || CALORIE_FLOORS.other;
  return Math.max(Math.round(raw), floor);
}

// ── MACRO DISTRIBUTION ────────────────────────────────────────────────────────
/**
 * Calculate macro targets in grams.
 * @param {number} targetCalories
 * @param {number} weightKg
 * @param {string} goalType - 'lose' | 'maintain' | 'gain'
 * @returns {{ protein: number, fat: number, carbs: number, fiber: number }}
 */
export function calculateMacros(targetCalories, weightKg, goalType) {
  const ratios  = PROTEIN_RATIOS[goalType] || PROTEIN_RATIOS.maintain;
  // Use midpoint of protein range
  const proteinRatio = (ratios.min + ratios.max) / 2;

  // Protein
  const proteinG   = Math.round(weightKg * proteinRatio);
  const proteinCal = proteinG * 4;

  // Fat — 25% of total calories
  const fatCal = Math.round(targetCalories * FAT_PERCENTAGE);
  const fatG   = Math.round(fatCal / 9);

  // Carbs — remaining calories
  const carbCal = targetCalories - proteinCal - fatCal;
  const carbG   = Math.round(Math.max(carbCal, 0) / 4);

  // Fiber recommendation (general guideline: 14g per 1000 kcal)
  const fiberG = Math.round((targetCalories / 1000) * 14);

  return {
    protein: proteinG,
    fat:     fatG,
    carbs:   carbG,
    fiber:   fiberG,
  };
}

// ── GOAL TYPE RESOLVER ────────────────────────────────────────────────────────
/**
 * Resolve the goal type string from the user's selected goal.
 * @param {string} goal - onboarding goal selection
 * @returns {'lose' | 'maintain' | 'gain'}
 */
export function resolveGoalType(goal) {
  if (goal === 'lose_weight')   return 'lose';
  if (goal === 'build_muscle')  return 'gain';
  return 'maintain';
}

// ── FULL CALCULATION ──────────────────────────────────────────────────────────
/**
 * Run the full calculation pipeline from raw onboarding data.
 * This is the main function called at the end of onboarding
 * and whenever user settings change.
 *
 * @param {Object} userData
 * @param {number} userData.weightKg
 * @param {number} userData.heightCm
 * @param {number} userData.age
 * @param {string} userData.sex
 * @param {string} userData.activityLevel
 * @param {string} userData.goal
 * @param {string} userData.goalAdjustment
 * @returns {Object} Full nutrition targets
 */
export function calculateTargets(userData) {
  const { weightKg, heightCm, age, sex, activityLevel, goal, goalAdjustment } = userData;

  const bmr            = calculateBMR(weightKg, heightCm, age, sex);
  const tdee           = calculateTDEE(bmr, activityLevel);
  const goalType       = resolveGoalType(goal);

  // Determine adjustment key
  let adjustmentKey = goalAdjustment;
  if (!adjustmentKey) {
    // Default adjustments if not specified
    if (goalType === 'lose')    adjustmentKey = 'lose_balanced';
    else if (goalType === 'gain') adjustmentKey = 'gain_lean';
    else                          adjustmentKey = 'maintain';
  }

  const targetCalories = calculateGoalCalories(tdee, adjustmentKey, sex);
  const macros         = calculateMacros(targetCalories, weightKg, goalType);

  return {
    bmr,
    tdee,
    targetCalories,
    macros,
    goalType,
    adjustmentKey,
    weeklyChange: GOAL_ADJUSTMENTS[adjustmentKey]?.weeklyKg || 0,
    appliedFloor: targetCalories === (CALORIE_FLOORS[sex] || CALORIE_FLOORS.other),
  };
}

// ── UNIT CONVERSION HELPERS ───────────────────────────────────────────────────
export function kgToLbs(kg)     { return Math.round(kg  * 2.20462 * 10) / 10; }
export function lbsToKg(lbs)    { return Math.round(lbs / 2.20462 * 10) / 10; }
export function cmToFtIn(cm)    {
  const totalInches = cm / 2.54;
  const ft          = Math.floor(totalInches / 12);
  const inches      = Math.round(totalInches % 12);
  return { ft, inches };
}
export function ftInToCm(ft, inches) {
  return Math.round(((ft * 12) + inches) * 2.54);
}
