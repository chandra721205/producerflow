import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { GoldBtn, WCard } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const PREVIEW_TILES = [
  { label: 'Activity', amount: REWARDS.activity },
  { label: 'Quality', amount: REWARDS.quality },
  { label: 'Trade', amount: REWARDS.trade },
];

/**
 * S3 — Welcome Bonus. Direct port of source's `S3` (lines 392-416):
 * celebratory screen, `WCard`, 3-tile reward preview, "Open Dashboard" CTA.
 * No back button (matches source — none present).
 *
 * Token award (source lines 292-295): R.signup=50 awarded once on entry,
 * guarded by `screenToksRef` (screen number 3) — same mechanism used for
 * S4's R.login award, so a second visit or re-render never re-awards it.
 */
export function WelcomeScreen() {
  const navigation = useNavigation<Nav>();
  const { wallet, addToks, screenToksRef } = useFlow();

  useEffect(() => {
    if (!screenToksRef.current.has(3)) {
      screenToksRef.current.add(3);
      addToks(REWARDS.signup, 'Welcome Bonus', 'Screen 3');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.burstCircle}>
          <Text style={styles.coinGlyph}>{'¤'}</Text>
        </View>
        <Text style={styles.title}>Welcome to TRADIE!</Text>
        <Text style={styles.bonusText}>+{REWARDS.signup} Tradie Tokens {'\u{1F389}'}</Text>
        <Text style={styles.bonusSub}>Signup Bonus · Earn at every step</Text>

        <WCard wallet={wallet} />

        <View style={styles.previewRow}>
          {PREVIEW_TILES.map(t => (
            <View key={t.label} style={styles.previewTile}>
              <Text style={styles.previewAmount}>+{t.amount}</Text>
              <Text style={styles.previewLabel}>{t.label}</Text>
            </View>
          ))}
        </View>

        <GoldBtn onPress={() => navigation.navigate('Dashboard')}>Open Dashboard {'→'}</GoldBtn>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.gradients.gold.colors[0] },
  content: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing[6] },
  burstCircle: {
    width: 128,
    height: 128,
    borderRadius: theme.radius.full,
    backgroundColor: theme.gradients.gold.colors[1],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing[6],
  },
  coinGlyph: { fontSize: 56, fontWeight: '700', color: '#FFFFFF' },
  title: {
    fontFamily: theme.typography.fonts.heading,
    fontSize: 30,
    fontWeight: theme.typography.weights.extrabold,
    color: '#FFFFFF',
    marginBottom: 4,
    textAlign: 'center',
  },
  bonusText: { fontSize: theme.typography.sizes.xl, fontWeight: theme.typography.weights.bold, color: '#FFFFFF', marginBottom: 4 },
  bonusSub: { fontSize: theme.typography.sizes.sm, color: 'rgba(255,255,255,0.7)', marginBottom: theme.spacing[6] },
  previewRow: { flexDirection: 'row', gap: theme.spacing[3], marginTop: theme.spacing[4], marginBottom: theme.spacing[6], width: '100%' },
  previewTile: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: theme.radius.xl,
    padding: theme.spacing[3],
    alignItems: 'center',
  },
  previewAmount: { color: '#FFFFFF', fontWeight: theme.typography.weights.bold, fontSize: theme.typography.sizes.md },
  previewLabel: { color: 'rgba(255,255,255,0.7)', fontSize: theme.typography.sizes.xs },
});
