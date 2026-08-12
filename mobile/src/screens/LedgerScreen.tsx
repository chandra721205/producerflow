import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, GoldBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface LedgerEntry {
  date: string;
  desc: string;
  cr: number | null;
  dr: number | null;
}

/**
 * S30 — Producer Ledger. Direct port of source's `S30` (lines 2139-2203).
 * PDF/Share buttons are no-ops in source (`onClick={() => {}}`), preserved
 * as inert here — not stubs pending wiring.
 */
export function LedgerScreen() {
  const navigation = useNavigation<Nav>();
  const { form } = useFlow();

  const gross = form.saleAmount || 258000;

  const entries: LedgerEntry[] = [
    { date: '04 Aug', desc: 'Sale Proceeds — Wheat Lot L491823', cr: gross - Math.round(gross * 0.025) - 8500, dr: null },
    { date: '02 Aug', desc: 'AgriTest Lab — Quality Sampling', cr: null, dr: 850 },
    { date: '30 Jul', desc: 'RapidAgri Transport', cr: null, dr: 8500 },
    { date: '28 Jul', desc: 'Fertilizer — DAP 50kg', cr: null, dr: 1400 },
    { date: '25 Jul', desc: 'Pesticide — Chlorpyrifos', cr: null, dr: 780 },
    { date: '20 Jul', desc: 'Irrigation Service', cr: null, dr: 2200 },
    { date: '15 Jul', desc: 'Seed Purchase — HD2967', cr: null, dr: 1800 },
  ];

  const totalCr = entries.reduce((s, e) => s + (e.cr || 0), 0);
  const totalDr = entries.reduce((s, e) => s + (e.dr || 0), 0);

  return (
    <Wrap>
      <Hdr title="Producer Ledger" n={30} onBack={() => navigation.navigate('Settlement')} sub="Season financial record" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.statsRow}>
          <View style={styles.statTile}>
            <Text style={styles.statGlyph}>{'\u{1F4C8}'}</Text>
            <Text style={styles.statLabel}>Total Income</Text>
            <Text style={[styles.statValue, { color: theme.colors.statusSuccess }]}>₹{totalCr.toLocaleString('en-IN')}</Text>
          </View>
          <View style={styles.statTile}>
            <Text style={styles.statGlyph}>{'\u{1F4C9}'}</Text>
            <Text style={styles.statLabel}>Total Expenses</Text>
            <Text style={[styles.statValue, { color: theme.colors.statusError }]}>₹{totalDr.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        <View style={styles.profitCard}>
          <Text style={styles.profitLabel}>Net Profit This Season</Text>
          <Text style={styles.profitValue}>₹{(totalCr - totalDr).toLocaleString('en-IN')}</Text>
          <Text style={styles.profitSub}>{form.quantity || '120'} Qtl {form.commodity?.commodity || 'Wheat'}</Text>
        </View>

        <View style={styles.txCard}>
          <View style={styles.txHead}>
            <Text style={styles.cardTitle}>Transactions</Text>
            <View style={styles.txBadges}>
              <View style={[styles.txBadge, { backgroundColor: `${theme.colors.statusSuccess}15` }]}>
                <Text style={[styles.txBadgeText, { color: theme.colors.statusSuccess }]}>CR</Text>
              </View>
              <View style={[styles.txBadge, { backgroundColor: `${theme.colors.statusError}15` }]}>
                <Text style={[styles.txBadgeText, { color: theme.colors.statusError }]}>DR</Text>
              </View>
            </View>
          </View>
          {entries.map((e, i) => (
            <View key={i} style={styles.txRow}>
              <Text style={styles.txDate}>{e.date}</Text>
              <Text style={styles.txDesc}>{e.desc}</Text>
              <Text style={[styles.txAmount, { color: e.cr ? theme.colors.statusSuccess : theme.colors.statusError }]}>
                {e.cr ? `+₹${e.cr.toLocaleString('en-IN')}` : `-₹${e.dr?.toLocaleString('en-IN')}`}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={[styles.actionBtn, { borderColor: theme.colors.bluePrimary }]} activeOpacity={0.85}>
            <Text style={[styles.actionText, { color: theme.colors.bluePrimary }]}>{'\u{2B07}\u{FE0F}'} PDF</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { borderColor: theme.colors.accentGoldDark }]} activeOpacity={0.85}>
            <Text style={[styles.actionText, { color: theme.colors.accentGoldDark }]}>{'\u{1F4E4}'} Share</Text>
          </TouchableOpacity>
        </View>

        <GoldBtn onPress={() => navigation.navigate('Reports')}>View Reports & Analytics {'→'}</GoldBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  statsRow: { flexDirection: 'row', gap: theme.spacing[3] },
  statTile: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], alignItems: 'center', ...theme.shadows.sm },
  statGlyph: { fontSize: 18, marginBottom: theme.spacing[1] },
  statLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  statValue: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.extrabold },
  profitCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], borderWidth: 2, borderColor: `${theme.colors.statusSuccess}30`, ...theme.shadows.sm },
  profitLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: 2 },
  profitValue: { fontSize: theme.typography.sizes['2xl'], fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess },
  profitSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: 2 },
  txCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, overflow: 'hidden', ...theme.shadows.sm },
  txHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  txBadges: { flexDirection: 'row', gap: theme.spacing[2] },
  txBadge: { paddingHorizontal: theme.spacing[2], paddingVertical: theme.spacing[1], borderRadius: theme.radius.full },
  txBadgeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold },
  txRow: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[3], paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  txDate: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', width: 48 },
  txDesc: { flex: 1, fontSize: theme.typography.sizes.xs, color: '#4B5563' },
  txAmount: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold },
  actionsRow: { flexDirection: 'row', gap: theme.spacing[3] },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 2, minHeight: 48 },
  actionText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold },
});
