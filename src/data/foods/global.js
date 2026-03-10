// ── GLOBAL FOOD DATABASE ──────────────────────────────────────────────────────
// Foods available in all regions. Merged with regional database on load.

const GLOBAL_FOODS = [
  {
    id: 'gl_001', name: 'Boiled Egg', region: 'GLOBAL',
    category: 'proteins', emoji: '🥚',
    per100g: { cal: 155, protein: 13, carbs: 1, fat: 11, fiber: 0 },
    servings: [
      { label: '1 egg',  grams: 50  },
      { label: '2 eggs', grams: 100 },
      { label: '3 eggs', grams: 150 },
    ],
    defaultServing: 0,
    tags: ['protein', 'egg', 'breakfast'],
    aliases: ['egg', 'boiled egg'],
  },
  {
    id: 'gl_002', name: 'Banana', region: 'GLOBAL',
    category: 'fruits', emoji: '🍌',
    per100g: { cal: 89, protein: 1, carbs: 23, fat: 0, fiber: 3 },
    servings: [
      { label: 'Small banana',  grams: 80  },
      { label: 'Medium banana', grams: 120 },
      { label: 'Large banana',  grams: 150 },
    ],
    defaultServing: 1,
    tags: ['fruit', 'snack', 'quick', 'carbs'],
    aliases: ['banana'],
  },
  {
    id: 'gl_003', name: 'Water', region: 'GLOBAL',
    category: 'drinks', emoji: '💧',
    per100g: { cal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 },
    servings: [
      { label: 'Glass (250ml)',  grams: 250 },
      { label: 'Bottle (500ml)', grams: 500 },
      { label: '1 Litre',        grams: 1000 },
    ],
    defaultServing: 0,
    tags: ['drink', 'water', 'hydration'],
    aliases: ['water'],
  },
  {
    id: 'gl_004', name: 'White Bread', region: 'GLOBAL',
    category: 'breakfast', emoji: '🍞',
    per100g: { cal: 265, protein: 9, carbs: 49, fat: 3, fiber: 3 },
    servings: [
      { label: '1 slice',    grams: 30  },
      { label: '2 slices',   grams: 60  },
      { label: 'Half loaf',  grams: 150 },
    ],
    defaultServing: 1,
    tags: ['breakfast', 'bread', 'carbs', 'morning'],
    aliases: ['bread', 'agege bread', 'white bread'],
  },
  {
    id: 'gl_005', name: 'Whole Milk', region: 'GLOBAL',
    category: 'drinks', emoji: '🥛',
    per100g: { cal: 61, protein: 3, carbs: 5, fat: 3, fiber: 0 },
    servings: [
      { label: 'Small glass (200ml)', grams: 200 },
      { label: 'Large glass (300ml)', grams: 300 },
    ],
    defaultServing: 0,
    tags: ['drink', 'milk', 'breakfast', 'dairy'],
    aliases: ['milk', 'whole milk'],
  },
  {
    id: 'gl_006', name: 'Orange', region: 'GLOBAL',
    category: 'fruits', emoji: '🍊',
    per100g: { cal: 47, protein: 1, carbs: 12, fat: 0, fiber: 2 },
    servings: [
      { label: 'Small orange',  grams: 100 },
      { label: 'Medium orange', grams: 150 },
      { label: 'Large orange',  grams: 200 },
    ],
    defaultServing: 1,
    tags: ['fruit', 'citrus', 'vitamin c', 'snack'],
    aliases: ['orange', 'oroma'],
  },
  {
    id: 'gl_007', name: 'Groundnuts (Peanuts)', region: 'GLOBAL',
    category: 'snacks_street', emoji: '🥜',
    per100g: { cal: 567, protein: 26, carbs: 16, fat: 49, fiber: 9 },
    servings: [
      { label: 'Small handful',  grams: 30 },
      { label: 'Medium handful', grams: 60 },
      { label: 'Large handful',  grams: 90 },
    ],
    defaultServing: 0,
    tags: ['snack', 'groundnut', 'peanut', 'protein', 'fat'],
    aliases: ['groundnut', 'peanut', 'epa'],
  },

  // ── DAIRY ─────────────────────────────────────────────────────────────────────
  {
    id: 'gl_008', name: 'Greek Yoghurt (Plain)', region: 'GLOBAL',
    category: 'dairy', emoji: '🍦',
    per100g: { cal: 97, protein: 9, carbs: 4, fat: 5, fiber: 0 },
    servings: [
      { label: 'Small tub (100g)', grams: 100 },
      { label: 'Medium tub (170g)', grams: 170 },
      { label: 'Large tub (250g)', grams: 250 },
    ],
    defaultServing: 0,
    tags: ['dairy', 'protein', 'probiotic', 'yoghurt', 'healthy', 'breakfast', 'snack', 'low carb'],
    aliases: ['greek yoghurt', 'greek yogurt', 'plain yoghurt', 'yoghurt', 'yogurt'],
  },
  {
    id: 'gl_009', name: 'Cottage Cheese', region: 'GLOBAL',
    category: 'dairy', emoji: '🧀',
    per100g: { cal: 98, protein: 11, carbs: 3, fat: 4, fiber: 0 },
    servings: [
      { label: 'Small portion (80g)',  grams: 80  },
      { label: 'Medium portion (150g)', grams: 150 },
      { label: 'Large portion (225g)', grams: 225 },
    ],
    defaultServing: 1,
    tags: ['dairy', 'protein', 'cheese', 'low fat', 'healthy', 'breakfast'],
    aliases: ['cottage cheese', 'curds', 'soft cheese'],
  },
  {
    id: 'gl_010', name: 'Low-Fat Yoghurt', region: 'GLOBAL',
    category: 'dairy', emoji: '🥛',
    per100g: { cal: 59, protein: 10, carbs: 4, fat: 0, fiber: 0 },
    servings: [
      { label: 'Small tub (100g)',  grams: 100 },
      { label: 'Medium tub (170g)', grams: 170 },
      { label: 'Large tub (250g)',  grams: 250 },
    ],
    defaultServing: 0,
    tags: ['dairy', 'protein', 'yoghurt', 'low fat', 'healthy', 'snack'],
    aliases: ['low fat yoghurt', '0% yoghurt', 'fat free yoghurt', 'skimmed yoghurt'],
  },

  // ── PROTEINS (GLOBAL) ─────────────────────────────────────────────────────────
  {
    id: 'gl_011', name: 'Whey Protein Shake', region: 'GLOBAL',
    category: 'proteins', emoji: '💪',
    per100g: { cal: 400, protein: 80, carbs: 7, fat: 7, fiber: 0 },
    servings: [
      { label: '1 scoop (30g)',  grams: 30 },
      { label: '2 scoops (60g)', grams: 60 },
    ],
    defaultServing: 0,
    tags: ['protein', 'whey', 'shake', 'supplement', 'gym', 'post-workout', 'muscle'],
    aliases: ['whey protein', 'protein shake', 'protein powder', 'whey shake', 'protein'],
  },
  {
    id: 'gl_012', name: 'Grilled Chicken Breast', region: 'GLOBAL',
    category: 'proteins', emoji: '🍗',
    per100g: { cal: 165, protein: 31, carbs: 0, fat: 4, fiber: 0 },
    servings: [
      { label: 'Small breast (100g)',  grams: 100 },
      { label: 'Medium breast (150g)', grams: 150 },
      { label: 'Large breast (200g)',  grams: 200 },
    ],
    defaultServing: 1,
    tags: ['protein', 'chicken', 'grilled', 'lean', 'healthy', 'gym', 'low fat', 'high protein'],
    aliases: ['chicken breast', 'grilled chicken', 'plain chicken', 'lean chicken'],
  },
  {
    id: 'gl_013', name: 'Tuna (Canned in Water)', region: 'GLOBAL',
    category: 'proteins', emoji: '🐟',
    per100g: { cal: 116, protein: 26, carbs: 0, fat: 1, fiber: 0 },
    servings: [
      { label: 'Small tin (80g)',   grams: 80  },
      { label: 'Regular tin (130g)', grams: 130 },
      { label: 'Large tin (185g)',   grams: 185 },
    ],
    defaultServing: 1,
    tags: ['protein', 'tuna', 'fish', 'canned', 'lean', 'healthy', 'low fat', 'omega 3'],
    aliases: ['tuna', 'canned tuna', 'tuna fish', 'geisha', 'sardine'],
  },
  {
    id: 'gl_014', name: 'Salmon (Grilled)', region: 'GLOBAL',
    category: 'proteins', emoji: '🐟',
    per100g: { cal: 208, protein: 20, carbs: 0, fat: 13, fiber: 0 },
    servings: [
      { label: 'Small fillet (100g)',  grams: 100 },
      { label: 'Medium fillet (150g)', grams: 150 },
      { label: 'Large fillet (200g)',  grams: 200 },
    ],
    defaultServing: 1,
    tags: ['protein', 'salmon', 'fish', 'omega 3', 'healthy', 'grilled', 'fatty fish'],
    aliases: ['salmon', 'grilled salmon', 'salmon fillet'],
  },

  // ── GRAINS & BREAKFAST (GLOBAL) ───────────────────────────────────────────────
  {
    id: 'gl_015', name: 'Rolled Oats (Dry)', region: 'GLOBAL',
    category: 'breakfast', emoji: '🥣',
    per100g: { cal: 379, protein: 13, carbs: 68, fat: 7, fiber: 10 },
    servings: [
      { label: '½ cup dry (40g)',  grams: 40  },
      { label: '1 cup dry (80g)',  grams: 80  },
    ],
    defaultServing: 0,
    tags: ['breakfast', 'oats', 'fibre', 'fiber', 'healthy', 'carbs', 'slow release', 'gym'],
    aliases: ['oats', 'rolled oats', 'oatmeal', 'quaker oats', 'porridge oats'],
  },
  {
    id: 'gl_016', name: 'Oatmeal (Cooked)', region: 'GLOBAL',
    category: 'breakfast', emoji: '🥣',
    per100g: { cal: 71, protein: 2, carbs: 12, fat: 1, fiber: 2 },
    servings: [
      { label: 'Small bowl (200g)',  grams: 200 },
      { label: 'Medium bowl (350g)', grams: 350 },
    ],
    defaultServing: 0,
    tags: ['breakfast', 'oats', 'porridge', 'healthy', 'fiber', 'morning', 'warm'],
    aliases: ['oatmeal', 'cooked oats', 'porridge', 'oat porridge'],
  },
  {
    id: 'gl_017', name: 'Granola', region: 'GLOBAL',
    category: 'breakfast', emoji: '🥣',
    per100g: { cal: 471, protein: 10, carbs: 64, fat: 20, fiber: 5 },
    servings: [
      { label: 'Small serving (40g)',  grams: 40  },
      { label: 'Medium serving (80g)', grams: 80  },
    ],
    defaultServing: 0,
    tags: ['breakfast', 'granola', 'cereal', 'crunchy', 'muesli', 'oats'],
    aliases: ['granola', 'muesli', 'crunchy cereal'],
  },
  {
    id: 'gl_018', name: 'Wholemeal Bread', region: 'GLOBAL',
    category: 'breakfast', emoji: '🍞',
    per100g: { cal: 247, protein: 9, carbs: 45, fat: 3, fiber: 6 },
    servings: [
      { label: '1 slice',  grams: 35  },
      { label: '2 slices', grams: 70  },
      { label: '4 slices', grams: 140 },
    ],
    defaultServing: 1,
    tags: ['breakfast', 'bread', 'wholemeal', 'brown bread', 'fiber', 'carbs'],
    aliases: ['wholemeal bread', 'brown bread', 'whole wheat bread', 'wheat bread'],
  },

  // ── SNACKS & NUTS (GLOBAL) ────────────────────────────────────────────────────
  {
    id: 'gl_019', name: 'Tigernut (Raw)', region: 'GLOBAL',
    category: 'snacks_street', emoji: '🟤',
    per100g: { cal: 409, protein: 5, carbs: 44, fat: 24, fiber: 10 },
    servings: [
      { label: 'Small handful (30g)',  grams: 30 },
      { label: 'Medium handful (60g)', grams: 60 },
      { label: 'Large handful (100g)', grams: 100 },
    ],
    defaultServing: 0,
    tags: ['snack', 'tigernut', 'aya', 'chufa', 'fiber', 'prebiotic', 'raw', 'healthy'],
    aliases: ['tigernut', 'tiger nut', 'aya', 'chufa', 'earth almond'],
  },
  {
    id: 'gl_020', name: 'Almonds', region: 'GLOBAL',
    category: 'snacks_street', emoji: '🌰',
    per100g: { cal: 579, protein: 21, carbs: 22, fat: 50, fiber: 13 },
    servings: [
      { label: 'Small handful (20g)',  grams: 20 },
      { label: 'Medium handful (40g)', grams: 40 },
      { label: 'Large handful (60g)',  grams: 60 },
    ],
    defaultServing: 0,
    tags: ['snack', 'almond', 'nut', 'protein', 'healthy fat', 'fiber', 'gym'],
    aliases: ['almond', 'almonds', 'almond nuts'],
  },
  {
    id: 'gl_021', name: 'Peanut Butter', region: 'GLOBAL',
    category: 'snacks_street', emoji: '🥜',
    per100g: { cal: 588, protein: 25, carbs: 20, fat: 50, fiber: 6 },
    servings: [
      { label: '1 teaspoon (10g)',   grams: 10 },
      { label: '1 tablespoon (16g)', grams: 16 },
      { label: '2 tablespoons (32g)', grams: 32 },
    ],
    defaultServing: 1,
    tags: ['snack', 'peanut butter', 'spread', 'protein', 'fat', 'healthy fat'],
    aliases: ['peanut butter', 'groundnut paste', 'peanut spread'],
  },

  // ── FRUITS (GLOBAL) ───────────────────────────────────────────────────────────
  {
    id: 'gl_022', name: 'Apple', region: 'GLOBAL',
    category: 'fruits', emoji: '🍎',
    per100g: { cal: 52, protein: 0, carbs: 14, fat: 0, fiber: 2 },
    servings: [
      { label: 'Small apple (130g)',  grams: 130 },
      { label: 'Medium apple (182g)', grams: 182 },
      { label: 'Large apple (220g)',  grams: 220 },
    ],
    defaultServing: 1,
    tags: ['fruit', 'apple', 'snack', 'fiber', 'sweet', 'vitamin c'],
    aliases: ['apple', 'green apple', 'red apple'],
  },
  {
    id: 'gl_023', name: 'Avocado', region: 'GLOBAL',
    category: 'fruits', emoji: '🥑',
    per100g: { cal: 160, protein: 2, carbs: 9, fat: 15, fiber: 7 },
    servings: [
      { label: 'Half avocado',  grams: 75  },
      { label: 'Whole avocado', grams: 150 },
    ],
    defaultServing: 0,
    tags: ['fruit', 'avocado', 'healthy fat', 'fiber', 'keto', 'omega 9', 'green'],
    aliases: ['avocado', 'avo', 'pear', 'butter fruit', 'avocado pear'],
  },
  {
    id: 'gl_024', name: 'Watermelon', region: 'GLOBAL',
    category: 'fruits', emoji: '🍉',
    per100g: { cal: 30, protein: 1, carbs: 8, fat: 0, fiber: 0 },
    servings: [
      { label: '1 slice (200g)',   grams: 200 },
      { label: '2 slices (400g)',  grams: 400 },
      { label: 'Large bowl (600g)', grams: 600 },
    ],
    defaultServing: 0,
    tags: ['fruit', 'watermelon', 'hydration', 'low calorie', 'sweet', 'summer'],
    aliases: ['watermelon', 'melon', 'egusi melon'],
  },
  {
    id: 'gl_025', name: 'Mango', region: 'GLOBAL',
    category: 'fruits', emoji: '🥭',
    per100g: { cal: 60, protein: 1, carbs: 15, fat: 0, fiber: 2 },
    servings: [
      { label: 'Small mango (150g)',  grams: 150 },
      { label: 'Medium mango (250g)', grams: 250 },
      { label: 'Large mango (350g)',  grams: 350 },
    ],
    defaultServing: 1,
    tags: ['fruit', 'mango', 'sweet', 'tropical', 'vitamin c', 'seasonal'],
    aliases: ['mango', 'mangoro'],
  },

  // ── VEGETABLES (GLOBAL) ───────────────────────────────────────────────────────
  {
    id: 'gl_026', name: 'Sweet Potato (Boiled)', region: 'GLOBAL',
    category: 'breakfast', emoji: '🍠',
    per100g: { cal: 86, protein: 2, carbs: 20, fat: 0, fiber: 3 },
    servings: [
      { label: '1 medium (130g)',  grams: 130 },
      { label: '1 large (200g)',   grams: 200 },
      { label: '2 medium (260g)',  grams: 260 },
    ],
    defaultServing: 1,
    tags: ['carbs', 'sweet potato', 'fiber', 'healthy', 'boiled', 'gym', 'beta carotene'],
    aliases: ['sweet potato', 'boiled sweet potato', 'orange potato', 'batan'],
  },
];

export default GLOBAL_FOODS;
