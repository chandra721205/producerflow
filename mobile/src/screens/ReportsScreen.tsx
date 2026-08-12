import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import type { BottomTabId } from '../state/FlowContext';
import { Wrap, Hdr, WCard, GoldBtn, GhostBtn, BNav } from '../components';
import { SCREEN_ROUTE_BY_NUMBER } from '../navigation/types';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;
type Tab = 'reports' | 'history' | 'feedback';

const TABS: { id: Tab; label: string }[] = [
  { id: 'reports', label: '\u{1F4CA} Reports' },
  { id: 'history', label: '\u{1F4CB} History' },
  { id: 'feedback', label: '⭐ Feedback' },
];

// Source S31, line 2241 — pcts don't sum to 100 (decorative demo bars,
// not derived from the cost values); preserved exactly, not normalized.
const COST_BREAKDOWN = [
  { l: 'Seeds & Inputs', v: 3980, pct: 24 },
  { l: 'Services', v: 2200, pct: 13 },
  { l: 'Transport', v: 8500, pct: 51 },
  { l: 'Lab & Testing', v: 850, pct: 5 },
  { l: 'Commission', v: 5160, pct: 31 },
];

const ACHIEVEMENTS = [
  { icon: '\u{1F33E}', l: 'First Crop' },
  { icon: '\u{1F517}', l: 'Chain Pioneer' },
  { icon: '\u{1F4B0}', l: 'Trade Master' },
  { icon: '⭐', l: 'Quality Star' },
];

/**
 * S31 — Reports & Analytics. Direct port of source's `S31` (lines
 * 2205-2315). One of only 3 screens that render `BNav` inline (source
 * comment, `navigation/types.ts`) — the others are Dashboard(S4) and
 * Profile(S33). "Start Next Crop Season" is the one documented loop-back
 * in this stack (RootNavigator.tsx architecture note): it pushes back to
 * CropSelection, which React Navigation resolves by popping to the
 * existing instance already in the stack rather than pushing a duplicate.
 */
export function ReportsScreen() {
  const navigation = useNavigation<Nav>();
  const { form, wallet, activeNav, setActiveNav } = useFlow();
  const [tab, setTab] = useState<Tab>('reports');
  const [rating, setRating] = useState(0);
  const [fbText, setFbText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const goToScreen = (screenNumber: number) => {
    navigation.navigate(SCREEN_ROUTE_BY_NUMBER[screenNumber] as never);
  };

  const goTab = (id: BottomTabId, screenNumber: number) => {
    setActiveNav(id);
    goToScreen(screenNumber);
  };

  const startNextSeason = () => navigation.navigate('CropSelection');
  const returnToDashboard = () => {
    setActiveNav('home');
    navigation.navigate('Dashboard');
  };

  const revenue = form.saleAmount || 258000;
  const statTiles = [
    { l: 'Revenue', v: `₹${revenue.toLocaleString('en-IN')}`, glyph: '$', color: theme.colors.statusSuccess },
    { l: 'Net Profit', v: `₹${(revenue - 13330).toLocaleString('en-IN')}`, glyph: '\u{1F4C8}', color: theme.colors.bluePrimary },
    { l: 'Qty Sold', v: `${form.quantity || 120} Qtl`, glyph: '\u{1F4E6}', color: theme.colors.accentGoldDark },
    { l: 'Tokens', v: `${wallet.balance} TT`, glyph: '¤', color: theme.flowColors.purple },
  ];

  return (
    <Wrap>
      <Hdr title="Reports & Analytics" n={31} onBack={() => navigation.navigate('Ledger')} sub="Season summary & insights" />
      <ScrollView contentContainerStyle={styles.content}>
        <WCard wallet={wallet} />

        <View style={styles.tabBar}>
          {TABS.map(t => (
            <TouchableOpacity
              key={t.id}
              onPress={() => setTab(t.id)}
              style={[styles.tabBtn, tab === t.id ? styles.tabBtnActive : null]}
              activeOpacity={0.85}
            >
              <Text style={[styles.tabText, tab === t.id ? styles.tabTextActive : null]}>{t.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === 'reports' ? (
          <View style={{ gap: theme.spacing[3] }}>
            <View style={styles.statsGrid}>
              {statTiles.map(s => (
                <View key={s.l} style={styles.statTile}>
                  <Text style={[styles.statGlyph, { color: s.color }]}>{s.glyph}</Text>
                  <Text style={styles.statValue}>{s.v}</Text>
                  <Text style={styles.statLabel}>{s.l}</Text>
                </View>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Cost Breakdown</Text>
              {COST_BREAKDOWN.map(x => (
                <View key={x.l} style={styles.costRow}>
                  <View style={styles.costLabelRow}>
                    <Text style={styles.costLabel}>{x.l}</Text>
                    <Text style={styles.costValue}>₹{x.v.toLocaleString('en-IN')}</Text>
                  </View>
                  <View style={styles.costBarTrack}>
                    <View style={[styles.costBarFill, { width: `${x.pct}%` }]} />
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Achievements</Text>
              <View style={styles.achievementsGrid}>
                {ACHIEVEMENTS.map(a => (
                  <View key={a.l} style={styles.achievementTile}>
                    <Text style={styles.achievementIcon}>{a.icon}</Text>
                    <Text style={styles.achievementLabel}>{a.l}</Text>
                  </View>
                ))}
              </View>
            </View>

            <GoldBtn onPress={() => {}}>{'\u{2B07}\u{FE0F}'} Download Full Report</GoldBtn>
          </View>
        ) : null}

        {tab === 'history' ? (
          <View style={styles.txCard}>
            <View style={styles.txHead}>
              <Text style={styles.cardTitle}>Token History ({wallet.transactions.length})</Text>
            </View>
            {wallet.transactions.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyGlyph}>{'¤'}</Text>
                <Text style={styles.emptyText}>No transactions yet.</Text>
              </View>
            ) : (
              wallet.transactions.slice(0, 12).map(tx => (
                <View key={tx.id} style={styles.txRow}>
                  <View style={styles.txIconWrap}>
                    <Text style={styles.txIcon}>{'\u{1F4C8}'}</Text>
                  </View>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={styles.txReason} numberOfLines={1}>{tx.reason}</Text>
                    <Text style={styles.txScreen}>{tx.screen}</Text>
                  </View>
                  <Text style={styles.txAmount}>+{tx.amount}</Text>
                </View>
              ))
            )}
          </View>
        ) : null}

        {tab === 'feedback' ? (
          <View style={{ gap: theme.spacing[4] }}>
            {!submitted ? (
              <>
                <View style={styles.card}>
                  <Text style={styles.cardTitle}>Rate This Season</Text>
                  <View style={styles.starsRow}>
                    {[1, 2, 3, 4, 5].map(n => (
                      <TouchableOpacity
                        key={n}
                        onPress={() => setRating(n)}
                        style={[styles.starBtn, { backgroundColor: n <= rating ? theme.colors.accentGold : '#F3F4F6' }]}
                        activeOpacity={0.85}
                      >
                        <Text style={[styles.starGlyph, { color: n <= rating ? theme.colors.accentGoldDark : '#D1D5DB' }]}>{'★'}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                  <TextInput
                    value={fbText}
                    onChangeText={setFbText}
                    placeholder="Share your experience..."
                    placeholderTextColor="#9CA3AF"
                    multiline
                    style={styles.feedbackInput}
                  />
                </View>
                <GoldBtn onPress={() => setSubmitted(true)} disabled={rating === 0}>
                  {'\u{1F44D}'} Submit Feedback
                </GoldBtn>
              </>
            ) : (
              <View style={styles.thankYouCard}>
                <Text style={styles.thankYouGlyph}>{'\u{1F64F}'}</Text>
                <Text style={styles.thankYouTitle}>Thank You!</Text>
                <Text style={styles.thankYouSub}>Your feedback helps TRADIE improve for every farmer.</Text>
              </View>
            )}
          </View>
        ) : null}

        <View style={{ gap: theme.spacing[3] }}>
          <GoldBtn onPress={startNextSeason}>{'\u{1F331}'} Start Next Crop Season</GoldBtn>
          <GhostBtn onPress={returnToDashboard}>{'← Return to Dashboard'}</GhostBtn>
        </View>
      </ScrollView>
      <BNav active={activeNav} onNav={goTab} onNotif={() => goToScreen(32)} />
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], paddingBottom: theme.spacing[24], gap: theme.spacing[4] },
  tabBar: { flexDirection: 'row', gap: theme.spacing[2], backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[1] + 2, ...theme.shadows.sm },
  tabBtn: { flex: 1, paddingVertical: theme.spacing[2], borderRadius: theme.radius.lg, alignItems: 'center', minHeight: 36, justifyContent: 'center' },
  tabBtnActive: { backgroundColor: theme.colors.accentGold },
  tabText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: '#9CA3AF' },
  tabTextActive: { color: theme.colors.bluePrimary },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  statTile: { width: '47%', backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[3], alignItems: 'center', ...theme.shadows.sm },
  statGlyph: { fontSize: 18, marginBottom: theme.spacing[1] },
  statValue: { fontSize: theme.typography.sizes.base, fontWeight: theme.typography.weights.extrabold, color: theme.colors.bluePrimary },
  statLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  costRow: { marginBottom: theme.spacing[2] },
  costLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 },
  costLabel: { fontSize: theme.typography.sizes.xs, color: '#6B7280' },
  costValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: '#374151' },
  costBarTrack: { height: 6, borderRadius: theme.radius.full, backgroundColor: '#F3F4F6', overflow: 'hidden' },
  costBarFill: { height: '100%', borderRadius: theme.radius.full, backgroundColor: theme.gradients.gold.colors[0] },
  achievementsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  achievementTile: { width: '47%', padding: theme.spacing[3], borderRadius: theme.radius.lg, alignItems: 'center', backgroundColor: `${theme.colors.accentGold}12` },
  achievementIcon: { fontSize: 24 },
  achievementLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: '#374151', marginTop: theme.spacing[1] },
  txCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, overflow: 'hidden', ...theme.shadows.sm },
  txHead: { paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  emptyState: { alignItems: 'center', padding: theme.spacing[8] },
  emptyGlyph: { fontSize: 28, color: '#D1D5DB', marginBottom: theme.spacing[2] },
  emptyText: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  txRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  txIconWrap: { width: 32, height: 32, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.statusSuccess}20`, alignItems: 'center', justifyContent: 'center' },
  txIcon: { fontSize: 14 },
  txReason: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: '#374151' },
  txScreen: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  txAmount: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: theme.spacing[2], marginBottom: theme.spacing[4] },
  starBtn: { width: 48, height: 48, borderRadius: theme.radius.lg, alignItems: 'center', justifyContent: 'center' },
  starGlyph: { fontSize: 22 },
  feedbackInput: { minHeight: 96, borderWidth: 1, borderColor: theme.flowColors.grayLight, borderRadius: theme.radius.lg, paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[3], fontSize: theme.typography.sizes.sm, color: theme.flowColors.grayDark, textAlignVertical: 'top' },
  thankYouCard: { alignItems: 'center', padding: theme.spacing[6], backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, ...theme.shadows.sm },
  thankYouGlyph: { fontSize: 36, marginBottom: theme.spacing[3] },
  thankYouTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  thankYouSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: theme.spacing[1], textAlign: 'center' },
});
