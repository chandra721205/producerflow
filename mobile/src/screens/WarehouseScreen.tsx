import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface WarehouseOption {
  name: string;
  type: string;
  cap: string;
  rate: string;
  temp: string;
  insured: boolean;
}

// Source S20, lines 1576-1579 — screen-local.
const WAREHOUSES: WarehouseOption[] = [
  { name: 'CWC Warehouse, Ludhiana', type: 'Govt.', cap: '5,000 MT', rate: '₹18/qtl/month', temp: 'Ambient', insured: true },
  { name: 'Punjab Agro Cold Store', type: 'Private', cap: '2,000 MT', rate: '₹35/qtl/month', temp: '4°C', insured: true },
  { name: 'NAFED Warehouse, Amritsar', type: 'Govt.', cap: '8,000 MT', rate: '₹14/qtl/month', temp: 'Ambient', insured: true },
];

/**
 * S20 — Warehouse Flow. Direct port of source's `S20` (lines 1573-1653).
 *
 * Preserved deliberately (not "fixed"): the source's monthly-cost math
 * strips `rate` with `.replace(/[₹,/qtl\/month]/g, '')` — a character
 * class, not a literal-string replace, so it removes any of those
 * individual characters anywhere in the string rather than the substring
 * "/qtl/month". Reproduced exactly here rather than corrected.
 */
export function WarehouseScreen() {
  const navigation = useNavigation<Nav>();
  const { form } = useFlow();
  const [selWh, setSelWh] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);

  const book = () => {
    setBooked(true);
    setTimeout(() => navigation.navigate('SellMethod'), 1200);
  };

  const qty = parseInt(form.quantity || '120', 10);
  const wh = selWh !== null ? WAREHOUSES[selWh] : null;
  const monthly = wh ? parseInt(wh.rate.replace(/[₹,/qtl/month]/g, ''), 10) * qty : 0;
  const pledgeLoan = Math.round(parseInt(form.quantity || '120', 10) * 2100 * 0.7);

  return (
    <Wrap>
      <Hdr title="Warehouse Storage" n={20} onBack={() => navigation.navigate('StorageDecision')} sub="Select storage facility" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F3ED}'} text="Store with a TRADIE-verified warehouse. Your lot earns a Warehouse Receipt — pledge it for an instant loan." accent={theme.colors.bluePrimary} />

        <View style={{ gap: theme.spacing[3] }}>
          {WAREHOUSES.map((w, i) => (
            <TouchableOpacity
              key={w.name}
              onPress={() => setSelWh(i)}
              style={[styles.whCard, { borderColor: selWh === i ? theme.colors.bluePrimary : 'transparent' }]}
              activeOpacity={0.85}
            >
              <View style={styles.whHead}>
                <View style={{ flex: 1 }}>
                  <View style={styles.whTitleRow}>
                    <Text style={styles.whName}>{w.name}</Text>
                    <View style={styles.whTypeBadge}>
                      <Text style={styles.whTypeText}>{w.type}</Text>
                    </View>
                  </View>
                  <Text style={styles.whMeta}>Cap: {w.cap} · Temp: {w.temp}</Text>
                </View>
                <Text style={styles.whRate}>{w.rate}</Text>
              </View>
              <View style={styles.whTagsRow}>
                {['\u{1F4CD} GPS', w.insured ? '\u{1F6E1}\u{FE0F} Insured' : '', '\u{1F4C4} Receipt']
                  .filter(Boolean)
                  .map(t => (
                    <View key={t} style={styles.whTag}>
                      <Text style={styles.whTagText}>{t}</Text>
                    </View>
                  ))}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {selWh !== null ? (
          <View style={styles.estCard}>
            <Text style={styles.estTitle}>Storage Cost Estimate</Text>
            <View style={styles.estGrid}>
              <View style={[styles.estTile, { backgroundColor: `${theme.colors.bluePrimary}08` }]}>
                <Text style={[styles.estValue, { color: theme.colors.bluePrimary }]}>₹{monthly.toLocaleString('en-IN')}</Text>
                <Text style={styles.estLabel}>per month</Text>
              </View>
              <View style={[styles.estTile, { backgroundColor: `${theme.colors.accentGold}10` }]}>
                <Text style={[styles.estValue, { color: theme.colors.accentGoldDark }]}>₹{(monthly * 1.5).toLocaleString('en-IN')}</Text>
                <Text style={styles.estLabel}>45 days</Text>
              </View>
              <View style={[styles.estTile, { backgroundColor: `${theme.colors.statusSuccess}10` }]}>
                <Text style={[styles.estValue, { color: theme.colors.statusSuccess }]}>+12%</Text>
                <Text style={styles.estLabel}>expected gain</Text>
              </View>
            </View>
            <View style={styles.pledgeBox}>
              <Text style={styles.pledgeText}>{'\u{1F4A1}'} Pledge option: Get ₹{pledgeLoan.toLocaleString('en-IN')} loan against this receipt</Text>
            </View>
          </View>
        ) : null}

        {!booked ? (
          <GoldBtn onPress={book} disabled={selWh === null}>
            {'\u{1F3ED}'} Book Warehouse Storage
          </GoldBtn>
        ) : (
          <View style={{ gap: theme.spacing[3] }}>
            <View style={styles.successRow}>
              <Text style={styles.successGlyph}>{'✅'}</Text>
              <Text style={styles.successText}>Booked! Warehouse Receipt being generated...</Text>
            </View>
            <GoldBtn onPress={() => navigation.navigate('SellMethod')}>Choose Selling Method {'→'}</GoldBtn>
          </View>
        )}
        <GhostBtn onPress={() => navigation.navigate('StorageDecision')}>{'← Back to Decision'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  whCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], borderWidth: 2, ...theme.shadows.sm },
  whHead: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: theme.spacing[2] },
  whTitleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  whName: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  whTypeBadge: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.bluePrimary}15` },
  whTypeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  whMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  whRate: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess, marginLeft: theme.spacing[2] },
  whTagsRow: { flexDirection: 'row', gap: theme.spacing[2] },
  whTag: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.statusSuccess}12` },
  whTagText: { fontSize: theme.typography.sizes.xs, color: theme.colors.statusSuccess },
  estCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  estTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  estGrid: { flexDirection: 'row', gap: theme.spacing[3] },
  estTile: { flex: 1, padding: theme.spacing[3], borderRadius: theme.radius.lg, alignItems: 'center' },
  estValue: { fontSize: theme.typography.sizes.base, fontWeight: theme.typography.weights.extrabold },
  estLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  pledgeBox: { marginTop: theme.spacing[3], padding: theme.spacing[3], borderRadius: theme.radius.lg, backgroundColor: `${theme.flowColors.purple}10` },
  pledgeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.purple },
  successRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], padding: theme.spacing[4], borderRadius: theme.radius.lg, backgroundColor: `${theme.colors.statusSuccess}15` },
  successGlyph: { fontSize: 18 },
  successText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
});
