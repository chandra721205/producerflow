import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface StorageOption {
  id: string;
  icon: string;
  label: string;
  desc: string;
  pros: string[];
  color: string;
  est: string;
  badge: string | null;
}

// Source S19, lines 1534-1544 — screen-local.
const OPTIONS: StorageOption[] = [
  {
    id: 'store',
    icon: '\u{1F3ED}',
    label: 'Store Now — Sell Later',
    desc: 'Secure govt. or private warehouse with full insurance. Sell at optimal price window.',
    pros: ['Better price potential', 'Insurance covered', 'Grade maintained'],
    color: theme.colors.bluePrimary,
    est: '₹2,40,000 est. (30 days)',
    badge: 'Recommended',
  },
  {
    id: 'sell',
    icon: '\u{1F4B0}',
    label: 'Sell Now',
    desc: 'Proceed to marketplace immediately. Quick cash, zero storage cost.',
    pros: ['Immediate payment', 'No storage cost', 'Zero waiting'],
    color: theme.colors.statusSuccess,
    est: '₹2,12,500 current market',
    badge: null,
  },
];

/**
 * S19 — Storage Decision. Direct port of source's `S19` (lines 1522-1570).
 */
export function StorageDecisionScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd } = useFlow();
  const [dec, setDec] = useState(form.storageDecision || '');

  const choose = (id: string) => {
    setDec(id);
    upd('storageDecision', id);
  };

  const goNext = () => {
    navigation.navigate(dec === 'store' ? 'Warehouse' : 'SellMethod');
  };

  return (
    <Wrap>
      <Hdr title="Storage Decision" n={19} onBack={() => navigation.navigate('Sampling')} sub="Store now or proceed to sell?" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.aiBanner}>
          <Text style={styles.aiSparkle}>{'✨'}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.aiLabel}>GROK AI RECOMMENDATION</Text>
            <Text style={styles.aiTitle}>{'\u{1F4E6}'} Store for 30–45 days</Text>
            <Text style={styles.aiSub}>Prices expected to rise 12% post-season. Est. gain: ₹15,000+</Text>
          </View>
        </View>

        <View style={{ gap: theme.spacing[3] }}>
          {OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.id}
              onPress={() => choose(opt.id)}
              style={[styles.optionCard, { borderColor: dec === opt.id ? opt.color : 'transparent' }]}
              activeOpacity={0.85}
            >
              <View style={styles.optionHead}>
                <Text style={styles.optionIcon}>{opt.icon}</Text>
                <View style={{ flex: 1 }}>
                  <View style={styles.optionTitleRow}>
                    <Text style={[styles.optionLabel, { color: opt.color }]}>{opt.label}</Text>
                    {opt.badge ? (
                      <View style={styles.optionBadge}>
                        <Text style={styles.optionBadgeText}>{opt.badge}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.optionDesc}>{opt.desc}</Text>
                </View>
              </View>
              <View style={styles.prosRow}>
                {opt.pros.map(p => (
                  <View key={p} style={[styles.prosChip, { backgroundColor: `${opt.color}12` }]}>
                    <Text style={[styles.prosChipText, { color: opt.color }]}>{'✓'} {p}</Text>
                  </View>
                ))}
              </View>
              <Text style={[styles.optionEst, { color: opt.color }]}>{opt.est}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <GoldBtn onPress={goNext} disabled={!dec}>
          {dec === 'store' ? 'Book Warehouse Storage' : 'Choose Selling Method'} {'→'}
        </GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('Sampling')}>{'← Back to Sampling'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing[2],
    padding: theme.spacing[4],
    borderRadius: theme.radius.xl,
    backgroundColor: theme.gradients.blue.colors[0],
  },
  aiSparkle: { fontSize: 16, marginTop: 2 },
  aiLabel: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.semibold,
    color: '#FDE68A',
    letterSpacing: 1,
    marginBottom: 2,
  },
  aiTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: '#FFFFFF' },
  aiSub: { fontSize: theme.typography.sizes.xs, color: '#BFDBFE', marginTop: 2 },
  optionCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], borderWidth: 2, ...theme.shadows.sm },
  optionHead: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[3], marginBottom: theme.spacing[2] },
  optionIcon: { fontSize: 28 },
  optionTitleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], marginBottom: 2 },
  optionLabel: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold },
  optionBadge: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.accentGold}30` },
  optionBadgeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.accentGoldDark },
  optionDesc: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  prosRow: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2], marginBottom: theme.spacing[1] },
  prosChip: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full },
  prosChipText: { fontSize: theme.typography.sizes.xs },
  optionEst: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold },
});
