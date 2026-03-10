// ── INTAKE THEME ─────────────────────────────────────────────────────────────
// Single source of truth for all design tokens.
// Never use hardcoded values in components — always reference this file.

export const Colors = {
  // ── LIGHT MODE ──────────────────────────────────────────────────────────
  light: {
    background:   '#FAF8F5',
    surface:      '#F2EFE9',
    surface2:     '#EDE8DF',
    border:       '#E8E2D9',
    textPrimary:  '#1A1612',
    textMuted:    '#9A8F82',
    textSubtle:   '#C4BAB0',
  },
  // ── DARK MODE ───────────────────────────────────────────────────────────
  dark: {
    background:   '#0E0E14',
    surface:      '#181820',
    surface2:     '#222230',
    border:       '#2A2A35',
    textPrimary:  '#F8F4F0',
    textMuted:    '#6B6570',
    textSubtle:   '#3A3840',
  },
  // ── BRAND (same in both modes) ───────────────────────────────────────────
  coral:    '#FF6B4A',
  coralLight: '#FF8C70',
  coralDark:  '#E5522F',
  amber:    '#E8A020',
  amberLight: '#F5B840',
  // ── SYSTEM ──────────────────────────────────────────────────────────────
  success:  '#3ECF8E',
  danger:   '#E85D5D',
  info:     '#5B8DEF',
  warning:  '#F59E0B',
  // ── MACRO COLOURS ───────────────────────────────────────────────────────
  protein:  '#5B8DEF',
  carbs:    '#E8A020',
  fat:      '#FF6B4A',
  fiber:    '#3ECF8E',
};

export const Typography = {
  // Display — Syne (headings, numbers, brand)
  display: {
    fontFamily: 'Syne_800ExtraBold',
    letterSpacing: -0.5,
  },
  heading1: {
    fontFamily: 'Syne_700Bold',
    fontSize: 32,
    letterSpacing: -0.5,
    lineHeight: 38,
  },
  heading2: {
    fontFamily: 'Syne_700Bold',
    fontSize: 24,
    letterSpacing: -0.3,
    lineHeight: 30,
  },
  heading3: {
    fontFamily: 'Syne_600SemiBold',
    fontSize: 20,
    letterSpacing: -0.2,
    lineHeight: 26,
  },
  // Body — Plus Jakarta Sans (all body text)
  bodyLarge: {
    fontFamily: 'PlusJakartaSans_500Medium',
    fontSize: 16,
    lineHeight: 24,
  },
  body: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 15,
    lineHeight: 22,
  },
  bodySmall: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 13,
    lineHeight: 19,
  },
  label: {
    fontFamily: 'PlusJakartaSans_600SemiBold',
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  caption: {
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  // Numbers — Syne for large calorie displays
  numberXL: {
    fontFamily: 'Syne_800ExtraBold',
    fontSize: 64,
    letterSpacing: -2,
    lineHeight: 64,
  },
  numberLG: {
    fontFamily: 'Syne_700Bold',
    fontSize: 40,
    letterSpacing: -1,
    lineHeight: 44,
  },
  numberMD: {
    fontFamily: 'Syne_600SemiBold',
    fontSize: 28,
    letterSpacing: -0.5,
    lineHeight: 32,
  },
};

export const Spacing = {
  xs:   4,
  sm:   8,
  md:   16,
  lg:   24,
  xl:   32,
  xxl:  48,
  xxxl: 64,
};

export const Radius = {
  sm:   8,
  md:   12,
  lg:   16,
  xl:   24,
  full: 999,
};

export const Shadow = {
  sm: {
    shadowColor: '#1A1612',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#1A1612',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#1A1612',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
};

// ── THEME HOOK HELPER ─────────────────────────────────────────────────────────
// Returns the correct color set based on color scheme
export function getTheme(colorScheme = 'light') {
  return {
    colors: {
      ...Colors[colorScheme],
      coral:      Colors.coral,
      coralLight: Colors.coralLight,
      coralDark:  Colors.coralDark,
      amber:      Colors.amber,
      amberLight: Colors.amberLight,
      success:    Colors.success,
      danger:     Colors.danger,
      info:       Colors.info,
      warning:    Colors.warning,
      protein:    Colors.protein,
      carbs:      Colors.carbs,
      fat:        Colors.fat,
      fiber:      Colors.fiber,
    },
    typography: Typography,
    spacing:    Spacing,
    radius:     Radius,
    shadow:     Shadow,
    isDark:     colorScheme === 'dark',
  };
}
