import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const PHASES = [
  { icon: '\u{1F331}', label: 'Sowing', color: theme.colors.statusSuccess, month: 10 },
  { icon: '\u{1F4A7}', label: 'Irrigation', color: theme.colors.blueLight, month: 11 },
  { icon: '\u{1F9EA}', label: 'Fertilization', color: '#8E44AD', month: 0 },
  { icon: '\u{1F33E}', label: 'Harvest', color: theme.colors.accentGoldDark, month: 3 },
];

const AI_RECOMMENDATIONS = [
  { icon: '\u{1F331}', text: 'Best sowing window: Oct 15–Nov 5' },
  { icon: '\u{1F4A7}', text: 'Irrigation: every 21 days after sowing' },
  { icon: '\u{1F9EA}', text: 'First dose of DAP at 30 DAS' },
  { icon: '\u{1F33E}', text: 'Expected harvest: March 20–April 10' },
];

/**
 * S7 — Crop Calendar. Direct port of source's `S7` (lines 637-723): month
 * selector, 30-day grid (hardcoded highlight days 5/15/25 matching the
 * selected month's phase, per source), 4 hardcoded phases, 4 static AI
 * recommendations, Export PDF/Share (no-op in source), "Start Activity
 * Log" -> S8.
 *
 * Omitted deliberately: source declares local `events`/`setEvents` state
 * seeded from `form.calendarEvents` (line 640) that is never rendered or
 * mutated anywhere in the screen — confirmed dead code in the Phase 3A
 * audit. Not reproduced here since it would be inert, invisible state with
 * no behavioral effect either way.
 */
export function CropCalendarScreen() {
  const navigation = useNavigation<Nav>();
  const [selMonth, setSelMonth] = useState(new Date().getMonth());

  const days = Array.from({ length: 30 }, (_, d) => d + 1);
  const hasEvent = (day: number) => PHASES.some(p => p.month === selMonth && (day === 5 || day === 15 || day === 25));

  return (
    <Wrap>
      <Hdr title="Crop Calendar" n={7} onBack={() => navigation.navigate('FarmDetails')} sub="AI-planned season schedule" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox
          icon={'\u{1F4C5}'}
          text="Grok AI generates your personalised crop calendar based on variety, location, and weather forecast."
          accent={theme.colors.bluePrimary}
        />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Season Timeline</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.monthRow}>
            {MONTHS.map((m, i) => (
              <TouchableOpacity
                key={m}
                onPress={() => setSelMonth(i)}
                style={[styles.monthChip, selMonth === i ? styles.monthChipActive : null]}
              >
                <Text style={[styles.monthText, selMonth === i ? styles.monthTextActive : null]}>{m}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.grid}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <Text key={`${d}-${i}`} style={styles.gridHeader}>
                {d}
              </Text>
            ))}
            {days.map(d => (
              <View key={d} style={[styles.dayCell, hasEvent(d) ? styles.dayCellActive : null]}>
                <Text style={[styles.dayText, hasEvent(d) ? styles.dayTextActive : null]}>{d}</Text>
              </View>
            ))}
          </View>

          <View style={styles.phaseList}>
            {PHASES.map(p => (
              <View key={p.label} style={[styles.phaseRow, { backgroundColor: `${p.color}10` }]}>
                <Text style={styles.phaseIcon}>{p.icon}</Text>
                <Text style={styles.phaseLabel}>{p.label}</Text>
                <Text style={styles.phaseMonth}>{MONTHS[p.month]}</Text>
                {p.month === selMonth ? (
                  <View style={[styles.phaseBadge, { backgroundColor: `${p.color}20` }]}>
                    <Text style={[styles.phaseBadgeText, { color: p.color }]}>This Month</Text>
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.aiHeaderRow}>
            <Text style={styles.aiSparkle}>{'✨'}</Text>
            <Text style={styles.cardTitle}>Grok AI Recommendations</Text>
          </View>
          {AI_RECOMMENDATIONS.map((r, i) => (
            <View key={i} style={styles.aiRow}>
              <Text style={styles.aiIcon}>{r.icon}</Text>
              <Text style={styles.aiText}>{r.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.8}>
            <Text style={[styles.outlineBtnText, { color: theme.colors.bluePrimary }]}>{'\u{1F4E5}'} Export PDF</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.8}>
            <Text style={[styles.outlineBtnText, { color: theme.colors.accentGoldDark }]}>{'\u{1F4E4}'} Share</Text>
          </TouchableOpacity>
        </View>

        <GoldBtn onPress={() => navigation.navigate('ActivityLog')}>Start Activity Log {'→'}</GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('FarmDetails')}>{'← Back to Farm Details'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  monthRow: { gap: theme.spacing[1] + 2, marginBottom: theme.spacing[4] },
  monthChip: { paddingHorizontal: theme.spacing[2] + 2, paddingVertical: theme.spacing[1] + 2, borderRadius: theme.radius.md, backgroundColor: '#F3F4F6', minHeight: 32, minWidth: 36, alignItems: 'center', justifyContent: 'center' },
  monthChipActive: { backgroundColor: theme.colors.accentGold },
  monthText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: '#9CA3AF' },
  monthTextActive: { color: theme.colors.bluePrimary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: theme.spacing[3] },
  gridHeader: { width: `${100 / 7}%`, textAlign: 'center', fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: 4 },
  dayCell: { width: `${100 / 7}%`, aspectRatio: 1, alignItems: 'center', justifyContent: 'center', borderRadius: theme.radius.md },
  dayCellActive: { backgroundColor: `${theme.colors.accentGold}30` },
  dayText: { fontSize: theme.typography.sizes.xs, color: '#374151' },
  dayTextActive: { color: theme.colors.accentGoldDark, fontWeight: theme.typography.weights.bold },
  phaseList: { gap: theme.spacing[2] },
  phaseRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], padding: theme.spacing[2], borderRadius: theme.radius.md },
  phaseIcon: { fontSize: 16 },
  phaseLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: theme.flowColors.grayDark },
  phaseMonth: { marginLeft: 'auto', fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  phaseBadge: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, marginLeft: theme.spacing[2] },
  phaseBadgeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold },
  aiHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], marginBottom: theme.spacing[3] },
  aiSparkle: { fontSize: 14 },
  aiRow: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[2], paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  aiIcon: { fontSize: 16 },
  aiText: { flex: 1, fontSize: theme.typography.sizes.xs, color: theme.flowColors.grayMid },
  actionsRow: { flexDirection: 'row', gap: theme.spacing[3] },
  outlineBtn: { flex: 1, paddingVertical: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 2, borderColor: theme.flowColors.grayLight, alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  outlineBtnText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold },
});
