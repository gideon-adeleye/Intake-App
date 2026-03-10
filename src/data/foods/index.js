// ── FOOD DATABASE INDEX ───────────────────────────────────────────────────────
// Handles loading regional + global foods and searching them.

import NG_FOODS    from './ng';
import EA_FOODS    from './ea';
import WA_FOODS    from './wa';
import GLOBAL_FOODS from './global';

// All African regional foods combined into one pan-African database
const AFRICAN_FOODS = [...NG_FOODS, ...EA_FOODS, ...WA_FOODS];

// ── LOAD DATABASE ─────────────────────────────────────────────────────────────
/**
 * Get the combined food database for a region.
 * All African regions share the full pan-African database + global foods.
 * @param {string} region - e.g. 'NG', 'KE', 'GH' (case-insensitive)
 * @returns {Array} Combined food list
 */
export function getFoodDatabase(region = 'NG') {
  return [...AFRICAN_FOODS, ...GLOBAL_FOODS];
}

// ── CATEGORIES ────────────────────────────────────────────────────────────────
export const CATEGORIES = {
  all:           { label: 'All',          emoji: '🍽️' },
  swallows:      { label: 'Swallows',     emoji: '🫓' },
  rice_dishes:   { label: 'Rice',         emoji: '🍚' },
  soups_stews:   { label: 'Soups',        emoji: '🫕' },
  proteins:      { label: 'Proteins',     emoji: '🥩' },
  snacks_street: { label: 'Snacks',       emoji: '🍢' },
  breakfast:     { label: 'Breakfast',    emoji: '☀️' },
  drinks:        { label: 'Drinks',       emoji: '🥤' },
  fruits:        { label: 'Fruits',       emoji: '🍊' },
  dairy:         { label: 'Dairy',        emoji: '🧀' },
};

// ── SEARCH ────────────────────────────────────────────────────────────────────
/**
 * Search foods by name, tags, and aliases.
 * Returns results ranked by relevance.
 * @param {string} query
 * @param {Array}  database - from getFoodDatabase()
 * @param {string} category - optional category filter
 * @returns {Array} Matching foods
 */
export function searchFoods(query, database, category = 'all') {
  const q = query.toLowerCase().trim();

  let results = database;

  // Category filter
  if (category !== 'all') {
    results = results.filter(f => f.category === category);
  }

  // No query — return all items for this category (or all foods)
  if (!q) return results;

  // Score each food
  const scored = results.map(food => {
    let score = 0;
    const name    = food.name.toLowerCase();
    const aliases = (food.aliases || []).map(a => a.toLowerCase());
    const tags    = (food.tags    || []).map(t => t.toLowerCase());

    // Exact name match
    if (name === q)              score += 100;
    // Name starts with query
    if (name.startsWith(q))      score += 50;
    // Name contains query
    if (name.includes(q))        score += 30;
    // Alias exact match
    if (aliases.includes(q))     score += 80;
    // Alias contains query
    if (aliases.some(a => a.includes(q))) score += 40;
    // Tag match
    if (tags.some(t => t.includes(q)))    score += 20;

    return { food, score };
  });

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(s => s.food)
    .slice(0, 15);
}

// ── CALORIE CALC FOR SERVING ──────────────────────────────────────────────────
/**
 * Calculate nutrition for a specific serving of a food.
 * @param {Object} food
 * @param {number} servingIndex
 * @param {number|null} customGrams - override serving with custom weight
 * @returns {Object} Nutrition values
 */
export function calculateServingNutrition(food, servingIndex, customGrams = null) {
  const grams = customGrams || food.servings[servingIndex]?.grams || 100;
  const ratio = grams / 100;

  return {
    grams,
    cal:     Math.round(food.per100g.cal     * ratio),
    protein: Math.round(food.per100g.protein * ratio),
    carbs:   Math.round(food.per100g.carbs   * ratio),
    fat:     Math.round(food.per100g.fat     * ratio),
    fiber:   Math.round(food.per100g.fiber   * ratio),
  };
}
