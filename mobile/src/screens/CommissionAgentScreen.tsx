import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface Agent {
  name: string;
  market: string;
  rating: string;
  trades: string;
  comm: string;
}

// Source S25, lines 1898-1902 — screen-local.
const AGENTS: Agent[] = [
  { name: 'Ramesh Kumar Arya', market: 'Ludhiana Mandi', rating: '4.8★', trades: '340+', comm: '2%' },
  { name: 'Suresh Agri Commission', market: 'Amritsar APMC', rating: '4.6★', trades: '220+', comm: '2.5%' },
  { name: 'Punjab Commodities', market: 'Patiala Market', rating: '4.7★', trades: '410+', comm: '1.8%' },
];

/**
 * S25 — Commission Agent. Direct port of source's `S25` (lines 1896-1930).
 *
 * Preserved deliberately: `sel` defaults to `0` (source line 1903), not
 * `null` — the first agent is pre-selected on entry, and the "Confirm
 * Agent & Arrange Transport" button has no `disabled` guard in source
 * either, so it's always pressable even without any user interaction.
 */
export function CommissionAgentScreen() {
  const navigation = useNavigation<Nav>();
  const { upd } = useFlow();
  const [sel, setSel] = useState(0);

  const choose = (i: number) => {
    setSel(i);
    upd('agentName', AGENTS[i].name);
  };

  return (
    <Wrap>
      <Hdr title="Commission Agent" n={25} onBack={() => navigation.navigate('SaleConfirm')} sub="Agent handles documentation & payment" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F91D}'} text="Choose a registered TRADIE agent to manage weighbridge, documentation, and payment coordination." accent={theme.colors.accentGoldDark} />

        <View style={{ gap: theme.spacing[3] }}>
          {AGENTS.map((a, i) => (
            <TouchableOpacity
              key={a.name}
              onPress={() => choose(i)}
              style={[styles.card, { borderColor: sel === i ? theme.colors.accentGold : 'transparent' }]}
              activeOpacity={0.85}
            >
              <View style={styles.head}>
                <View>
                  <View style={styles.nameRow}>
                    <Text style={styles.name}>{a.name}</Text>
                    <Text style={styles.verifiedGlyph}>{'✓'}</Text>
                  </View>
                  <Text style={styles.meta}>{a.market} · {a.rating} · {a.trades} trades</Text>
                </View>
                <Text style={styles.comm}>{a.comm}</Text>
              </View>
              {sel === i ? (
                <View style={styles.tagsRow}>
                  {['Licensed', 'Insured', 'GPS'].map(t => (
                    <View key={t} style={styles.tag}>
                      <Text style={styles.tagText}>{t}</Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </TouchableOpacity>
          ))}
        </View>

        <GoldBtn onPress={() => navigation.navigate('Transport')}>Confirm Agent & Arrange Transport {'→'}</GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('Transport')}>Skip — Self Transport</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], borderWidth: 2, minHeight: 84, ...theme.shadows.sm },
  head: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  name: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  verifiedGlyph: { fontSize: 12, fontWeight: '700', color: theme.colors.bluePrimary },
  meta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  comm: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.extrabold, color: theme.colors.bluePrimary },
  tagsRow: { flexDirection: 'row', gap: theme.spacing[2], marginTop: theme.spacing[2] },
  tag: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.bluePrimary}12` },
  tagText: { fontSize: theme.typography.sizes.xs, color: theme.colors.bluePrimary },
});
