import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../../theme';

function PlaceholderScreen({ title, subtitle }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 16 }]}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.sub}>{subtitle}</Text>
    </View>
  );
}

export function LogScreen() {
  return <PlaceholderScreen title="Log Meal" subtitle="Food search and logging — coming next session." />;
}

export function ProgressScreen() {
  return <PlaceholderScreen title="Progress" subtitle="Weekly charts and streak tracker — coming next session." />;
}

export function ProfileScreen() {
  return <PlaceholderScreen title="Profile" subtitle="Settings and goal editing — coming next session." />;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.light.background, paddingHorizontal: Spacing.lg },
  title: { fontFamily: 'Syne_700Bold', fontSize: 28, color: Colors.light.textPrimary, marginBottom: 8, letterSpacing: -0.5 },
  sub: { fontFamily: 'PlusJakartaSans_400Regular', fontSize: 15, color: Colors.light.textMuted },
});
