import React, { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import type { BottomTabId } from '../state/FlowContext';
import { Wrap, WCard, GoldBtn, Chip, BNav } from '../components';
import { SCREEN_ROUTE_BY_NUMBER } from '../navigation/types';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

// Icon fidelity: no dependency installed (per direction) — see per-item
// comments below for which glyphs are colorable text characters vs emoji
// fallbacks (documented gaps), matching the approach used in components/.

const STATS = [
  { label: 'Lots', value: '3', glyph: '\u{1F4E6}', color: theme.colors.accentGold }, // 📦 Package — emoji, no colorable equivalent
  { label: 'Orders', value: '1', glyph: '\u{1F6D2}', color: theme.colors.statusSuccess }, // 🛒 ShoppingCart — emoji
  { label: 'Revenue', value: '₹2.4L', glyph: '$', color: theme.colors.bluePrimary }, // $ DollarSign — colorable, close match
];

interface QuickAction {
  label: string;
  glyph: string;
  screenNumber: number;
  color: string;
}

// Source S4 (lines 425-430): qa array — New Crop->crop(5), Activities->activity(8),
// Inputs->inputs(9), Services->services(12).
const QUICK_ACTIONS: QuickAction[] = [
  { label: 'New Crop', glyph: '\u{1F331}', screenNumber: 5, color: theme.colors.statusSuccess }, // 🌱 Sprout — emoji
  { label: 'Activities', glyph: '☰', screenNumber: 8, color: theme.colors.accentGoldDark }, // ☰ approximates Activity — colorable
  { label: 'Inputs', glyph: '▤', screenNumber: 9, color: theme.colors.bluePrimary }, // ▤ approximates Layers — colorable
  { label: 'Services', glyph: '⚙', screenNumber: 12, color: theme.flowColors.purple }, // ⚙ Settings — colorable, close match
];

// Source S4 (lines 495-499): hardcoded recent-activity rows, unchanged from source.
const RECENT_ACTIVITY = [
  { glyph: '\u{1F33E}', text: 'Wheat Lot #L4521 listed', time: '2h ago', tokens: 5 },
  { glyph: '✅', text: 'Quality check passed — Grade A', time: '1d ago', tokens: 10 },
  { glyph: '\u{1F4B0}', text: 'Payment ₹45,000 received', time: '2d ago', tokens: 20 },
];

/**
 * S4 — Dashboard. Direct port of TRADIEProducerFlowPrototypeRefined.tsx's
 * `S4` (lines 419-514): main producer hub — custom header (not the shared
 * `Hdr`, matching source which doesn't use it here either), Grok AI insight
 * banner, wallet card, 3 stat tiles, Quick Actions grid, recent-activity
 * list, "Start New Crop Season" CTA, and the 5-tab `BNav`.
 *
 * Resolves the Phase 1B/3B DashboardScreen conflict: replaces the deleted
 * orphaned "Appointments" screen (unrelated to ProducerFlow) with the true
 * S4 implementation. This is the only screen implemented in Phase 3B —
 * S5-S34 remain PlaceholderScreen.
 */
export function DashboardScreen() {
  const navigation = useNavigation<Nav>();
  const { wallet, role, activeNav, setActiveNav, addToks, screenToksRef } = useFlow();

  // Source lines 296-299: one-time "Daily Login" token award (R.login = 5,
  // source line 139) on Dashboard entry. Source guards this with
  // `screenToksRef` (a Set that lives for the whole app session) so it can
  // never fire twice even if `screen`/this component re-renders or the
  // user revisits S4 later — `screenToksRef` lives in FlowContext (above
  // this component, Phase 3B), so the same guarantee holds here: the
  // effect's dependency array is empty (fires once per mount), and the ref
  // check makes even a hypothetical remount a no-op after the first award.
  useEffect(() => {
    if (!screenToksRef.current.has(4)) {
      screenToksRef.current.add(4);
      addToks(5, 'Daily Login', 'Screen 4');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToScreen = (screenNumber: number) => {
    // React Navigation's `navigate()` overloads are per-literal-route-name;
    // they don't accept a route-name value typed as the `RootStackScreenName`
    // union even though every member is individually valid — a known typing
    // limitation, not a runtime issue. `as never` is the standard workaround.
    navigation.navigate(SCREEN_ROUTE_BY_NUMBER[screenNumber] as never);
  };

  // Source line 480: every Quick Action (and the bottom CTA) sets
  // activeNav='crops' unconditionally, regardless of which action was
  // tapped — preserved exactly as-is (not "fixed"; it reads as deliberate
  // source behavior, not dead/broken code).
  const goQuickAction = (screenNumber: number) => {
    setActiveNav('crops');
    goToScreen(screenNumber);
  };

  // BNav's onNav(id, n): n is a screen NUMBER, matching source's `nav(id, n)`
  // (line 307) — converted to a route name via SCREEN_ROUTE_BY_NUMBER.
  const goTab = (id: BottomTabId, screenNumber: number) => {
    setActiveNav(id);
    goToScreen(screenNumber);
  };

  return (
    <Wrap style={styles.wrapOverride}>
      {/* Custom sticky header — source does not use the shared Hdr component
          on S4 (lines 433-452); it has its own bespoke layout. */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoGlyph}>{'\u{1F343}'}</Text>
            </View>
            <View>
              <Text style={styles.brand}>TRADIE</Text>
              <Text style={styles.roleText}>
                {'\u{1F33E}'} {role || 'Producer'} Dashboard
              </Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconBtn} onPress={() => goToScreen(32)} activeOpacity={0.8}>
              <Text style={styles.bellGlyph}>{'\u{1F514}'}</Text>
              <View style={styles.unreadDot} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.avatar} onPress={() => goToScreen(33)} activeOpacity={0.8}>
              <Text style={styles.avatarText}>RK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Grok AI Insight banner (source lines 454-463) — flat fallback for
            gradientBlue pending a gradient library. */}
        <View style={styles.aiBanner}>
          <Text style={styles.aiSparkle}>{'✨'}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.aiLabel}>GROK AI INSIGHT</Text>
            <Text style={styles.aiTitle}>Wheat prices {'↑'}8% in Punjab this week</Text>
            <Text style={styles.aiSub}>Best listing window: next 5 days {'→'}</Text>
          </View>
        </View>

        {/* WCard tap -> Ledger (source line 464), no activeNav change */}
        <WCard wallet={wallet} onPress={() => goToScreen(30)} />

        {/* Stat tiles (source lines 465-474) */}
        <View style={styles.statsRow}>
          {STATS.map(s => (
            <View key={s.label} style={styles.statTile}>
              <Text style={[styles.statGlyph, { color: s.color }]}>{s.glyph}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions (source lines 475-489) */}
        <View>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.qaGrid}>
            {QUICK_ACTIONS.map(a => (
              <TouchableOpacity
                key={a.label}
                style={styles.qaBtn}
                onPress={() => goQuickAction(a.screenNumber)}
                activeOpacity={0.85}
              >
                <View style={[styles.qaIconWrap, { backgroundColor: `${a.color}18` }]}>
                  <Text style={[styles.qaGlyph, { color: a.color }]}>{a.glyph}</Text>
                </View>
                <Text style={styles.qaLabel}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Activity (source lines 490-506) — "View All" -> Reports,
            no activeNav change (source line 493). */}
        <View>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity onPress={() => goToScreen(31)}>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>
          {RECENT_ACTIVITY.map((a, i) => (
            <View key={i} style={styles.activityRow}>
              <Text style={styles.activityGlyph}>{a.glyph}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.activityText} numberOfLines={1}>
                  {a.text}
                </Text>
                <Text style={styles.activityTime}>{a.time}</Text>
              </View>
              <Chip amount={a.tokens} />
            </View>
          ))}
        </View>

        {/* Source lines 507-509: "Start New Crop Season" also sets
            activeNav='crops', same as the Quick Actions. */}
        <GoldBtn onPress={() => goQuickAction(5)}>
          {'\u{1F331}'} Start New Crop Season {'→'}
        </GoldBtn>
      </ScrollView>

      <BNav active={activeNav} onNav={goTab} onNotif={() => goToScreen(32)} />
    </Wrap>
  );
}

const styles = StyleSheet.create({
  wrapOverride: {
    paddingBottom: 0, // header/content/BNav manage their own spacing on this screen
  },
  header: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    ...theme.shadows.sm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  logoCircle: {
    width: 36,
    height: 36,
    borderRadius: theme.radius.xl,
    backgroundColor: theme.gradients.gold.colors[0],
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlyph: { fontSize: 18 },
  brand: {
    fontFamily: theme.typography.fonts.heading,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.extrabold,
    color: theme.colors.bluePrimary,
  },
  roleText: { fontSize: theme.typography.sizes.xs, color: theme.flowColors.grayMid },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: theme.radius.xl,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellGlyph: { fontSize: 16 },
  unreadDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.statusError,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: theme.radius.full,
    backgroundColor: theme.gradients.blue.colors[0],
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: '700', fontSize: theme.typography.sizes.xs },
  content: {
    padding: theme.spacing[4],
    paddingBottom: theme.spacing[24], // clearance for the fixed BNav
    gap: theme.spacing[4],
  },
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
  statsRow: { flexDirection: 'row', gap: theme.spacing[3] },
  statTile: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: theme.radius.xl,
    padding: theme.spacing[3],
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  statGlyph: { fontSize: 18, marginBottom: 4 },
  statValue: { fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.extrabold, color: theme.colors.bluePrimary },
  statLabel: { fontSize: theme.typography.sizes.xs, color: theme.flowColors.grayMid },
  sectionTitle: {
    fontFamily: theme.typography.fonts.heading,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.bluePrimary,
    marginBottom: theme.spacing[3],
  },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: theme.spacing[1] },
  viewAll: { fontSize: theme.typography.sizes.xs, color: theme.colors.blueLight },
  qaGrid: { flexDirection: 'row', gap: theme.spacing[2] },
  qaBtn: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing[2],
    backgroundColor: '#FFFFFF',
    borderRadius: theme.radius.xl,
    paddingVertical: theme.spacing[3],
    minHeight: 72,
    ...theme.shadows.sm,
  },
  qaIconWrap: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qaGlyph: { fontSize: 18 },
  qaLabel: { fontSize: 10, color: theme.flowColors.grayMid },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    backgroundColor: '#FFFFFF',
    borderRadius: theme.radius.lg,
    padding: theme.spacing[3],
    marginBottom: theme.spacing[2],
    ...theme.shadows.sm,
  },
  activityGlyph: { fontSize: 20 },
  activityText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: theme.flowColors.grayDark },
  activityTime: { fontSize: theme.typography.sizes.xs, color: theme.flowColors.grayMid },
});
