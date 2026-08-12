import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface SellMethod {
  id: string;
  icon: string;
  label: string;
  desc: string;
  badge: string | null;
}

// Source S21, lines 128-135 (module-level `SELL_METHODS`) — screen-local here.
const SELL_METHODS: SellMethod[] = [
  { id: 'location', icon: '\u{1F4CD}', label: 'Farm Gate Sale', desc: 'Buyer picks up from your farm.', badge: null },
  { id: 'agent', icon: '\u{1F91D}', label: 'Commission Agent', desc: 'Agent arranges buyer. 2–4% commission.', badge: 'Popular' },
  { id: 'warehouse', icon: '\u{1F3ED}', label: 'At Warehouse', desc: 'Transport to certified warehouse.', badge: null },
  { id: 'auction', icon: '\u{1F528}', label: 'Open Auction', desc: 'Multiple buyers bid simultaneously.', badge: 'Best Price' },
  { id: 'registered', icon: '✅', label: 'Registered Buyer', desc: 'Pre-verified institutional buyer.', badge: null },
  { id: 'direct', icon: '\u{1F4AC}', label: 'Direct Negotiation', desc: 'One-on-one chat + counter-offer.', badge: null },
];

/**
 * S21 — Sell Method. Direct port of source's `S21` (lines 1655-1686).
 *
 * Back target is conditional on `form.storageDecision`, matching source
 * exactly (line 1660) — the mirror image of `StorageDecisionScreen`'s
 * forward branch to this same pair of screens.
 */
export function SellMethodScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd } = useFlow();
  const [sel, setSel] = useState(form.sellMethod || '');

  const goBack = () => {
    navigation.navigate(form.storageDecision === 'store' ? 'Warehouse' : 'StorageDecision');
  };

  const choose = (id: string) => {
    setSel(id);
    upd('sellMethod', id);
  };

  return (
    <Wrap>
      <Hdr title="Choose Selling Method" n={21} onBack={goBack} sub="6 ways to sell your produce" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F4A1}'} text="Each method suits a different goal. Auction gives best price; Farm Gate gives fastest payment." />

        <View style={{ gap: theme.spacing[3] }}>
          {SELL_METHODS.map(m => (
            <TouchableOpacity
              key={m.id}
              onPress={() => choose(m.id)}
              style={[styles.card, { borderColor: sel === m.id ? theme.colors.accentGold : 'transparent' }]}
              activeOpacity={0.85}
            >
              <View style={styles.row}>
                <Text style={styles.icon}>{m.icon}</Text>
                <View style={{ flex: 1 }}>
                  <View style={styles.titleRow}>
                    <Text style={styles.label}>{m.label}</Text>
                    {m.badge ? (
                      <View style={styles.badge}>
                        <Text style={styles.badgeText}>{m.badge}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={styles.desc}>{m.desc}</Text>
                </View>
                {sel === m.id ? <Text style={styles.checkGlyph}>{'✓'}</Text> : null}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <GoldBtn onPress={() => navigation.navigate('Marketplace')} disabled={!sel}>
          Proceed to Marketplace {'→'}
        </GoldBtn>
        {/* Unconditionally StorageDecision, matching source (line 1682) —
            unlike the Hdr's onBack above, this ghost button does NOT branch
            on form.storageDecision even when the header back arrow would. */}
        <GhostBtn onPress={() => navigation.navigate('StorageDecision')}>{'← Back to Storage Decision'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[3] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], borderWidth: 2, minHeight: 72, justifyContent: 'center', ...theme.shadows.sm },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[3] },
  icon: { fontSize: 28 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], marginBottom: 2 },
  label: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  badge: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.accentGold}20` },
  badgeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.accentGoldDark },
  desc: { fontSize: theme.typography.sizes.xs, color: '#6B7280' },
  checkGlyph: { fontSize: 18, fontWeight: '700', color: theme.colors.accentGold },
});
