
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, Radius } from '../../theme';

export default function WelcomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.bgCircle} />
      <View style={styles.bgCircle2} />

      <View style={styles.center}>
        <View style={styles.logoWrap}>
          <Text style={styles.logoText}>intake</Text>
          <View style={styles.logoDot} />
        </View>
        <Text style={styles.tagline}>Your personal nutrition guide.</Text>
        <Text style={styles.taglineSub}>Built for the way you eat.</Text>
      </View>

      <View style={styles.dotsRow}>
        {['🍚', '🥩', '🫕', '🥤', '🍌'].map((emoji, i) => (
          <View key={i} style={styles.dotItem}>
            <Text style={styles.dotEmoji}>{emoji}</Text>
          </View>
        ))}
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.disclaimer}>
          Takes less than 2 minutes.{'\n'}No account needed to start.
        </Text>
        <TouchableOpacity
          style={styles.ctaBtn}
          onPress={() => navigation.navigate('Goal')}
          activeOpacity={0.85}
        >
          <Text style={styles.ctaBtnText}>Get Started  →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingHorizontal: Spacing.lg,
  },
  bgCircle: {
    position: 'absolute', top: -120, right: -80,
    width: 300, height: 300, borderRadius: 150,
    backgroundColor: Colors.coral, opacity: 0.08,
  },
  bgCircle2: {
    position: 'absolute', bottom: 80, left: -100,
    width: 250, height: 250, borderRadius: 125,
    backgroundColor: Colors.amber, opacity: 0.07,
  },
  center: { flex: 1, justifyContent: 'center', gap: Spacing.md },
  logoWrap: { flexDirection: 'row', alignItems: 'flex-start', gap: 4 },
  logoText: {
    fontFamily: 'Syne_800ExtraBold', fontSize: 56,
    color: '#111111', letterSpacing: -2, lineHeight: 56,
  },
  logoDot: { width: 13, height: 13, borderRadius: 7, backgroundColor: Colors.coral, marginTop: 8 },
  tagline: { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 20, color: Colors.light.textPrimary, lineHeight: 28 },
  taglineSub: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 18, color: Colors.light.textMuted, lineHeight: 26 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: Spacing.sm, marginBottom: Spacing.xl },
  dotItem: {
    width: 48, height: 48, borderRadius: 12,
    backgroundColor: Colors.light.surface, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: Colors.light.border,
  },
  dotEmoji: { fontSize: 22 },
  bottomSection: { gap: Spacing.md, paddingBottom: Spacing.lg },
  disclaimer: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 13, color: Colors.light.textMuted, textAlign: 'center', lineHeight: 20 },
  ctaBtn: {
    backgroundColor: Colors.coral, borderRadius: Radius.lg,
    paddingVertical: Spacing.md + 4, alignItems: 'center',
  },
  ctaBtnText: { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 17, color: '#FFFFFF' },
});
