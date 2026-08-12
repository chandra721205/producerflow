import React, { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn, Chip } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

// Source S14, lines 1189-1195 — all hardcoded, all marked `ok: true`
// unconditionally, not derived from any real measurement.
const PARAMS = [
  { label: 'Moisture', value: '12.5%', target: '<14%' },
  { label: 'Protein', value: '11.8%', target: '>11%' },
  { label: 'Foreign Matter', value: '0.3%', target: '<1%' },
  { label: 'Damaged Kernels', value: '1.2%', target: '<2%' },
  { label: 'Aflatoxin', value: '2 ppb', target: '<4 ppb' },
];

/**
 * S14 — AI Quality Assessment. Direct port of source's `S14`
 * (lines 1184-1255). No `onDraft` on this Hdr call, matching source.
 * `qualityScore` is hardcoded to 87, not computed from any input.
 */
export function AIQualityScreen() {
  const navigation = useNavigation<Nav>();
  const { upd, addToks, screenToksRef } = useFlow();
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);

  const run = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setDone(true);
      upd('qualityScore', 87);
    }, 3000);
  };

  const proceed = () => {
    // Guarded by screenToksRef (same one-time-per-screen mechanism as S3/S4)
    // so navigating back to this screen and pressing Proceed again can't
    // re-award — react-navigation's native-stack keeps this screen mounted
    // on back-navigation, unlike source's remount-per-visit SPA model.
    if (!screenToksRef.current.has(14)) {
      screenToksRef.current.add(14);
      addToks(REWARDS.quality, 'Quality Check Passed', 'Screen 14');
    }
    navigation.navigate('HarvestListing');
  };

  return (
    <Wrap>
      <Hdr title="AI Quality Assessment" n={14} onBack={() => navigation.navigate('MediaCapture')} sub="Grok AI real-time analysis" />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F916}'} text="Grok AI tests your crop against FSSAI, AGMARK, and international quality standards." accent={theme.colors.bluePrimary} />

        <View style={styles.scoreCard}>
          {done ? (
            <>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreValue}>87</Text>
                <Text style={styles.scoreMax}>/100</Text>
              </View>
              <View style={styles.gradeRow}>
                <Text style={styles.gradeGlyph}>{'\u{1F3C6}'}</Text>
                <Text style={styles.gradeText}>Grade A — Excellent</Text>
                <Chip amount={REWARDS.quality} />
              </View>
            </>
          ) : scanning ? (
            <View style={styles.scanningBlock}>
              <ActivityIndicator size="large" color={theme.colors.bluePrimary} />
              <Text style={styles.scanningText}>Analyzing with Grok AI...</Text>
            </View>
          ) : (
            <>
              <Text style={styles.idleGlyph}>{'⚡'}</Text>
              <Text style={styles.idleText}>Run AI quality scan on your crop</Text>
              <GoldBtn onPress={run}>Start AI Quality Scan {'✨'}</GoldBtn>
            </>
          )}
        </View>

        {done ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Quality Parameters</Text>
            {PARAMS.map(p => (
              <View key={p.label} style={styles.paramRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.paramLabel}>{p.label}</Text>
                  <Text style={styles.paramTarget}>Target: {p.target}</Text>
                </View>
                <Text style={styles.paramValue}>{p.value}</Text>
                <Text style={styles.paramCheck}>{'✅'}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {done ? (
          <GoldBtn onPress={proceed}>Proceed to Harvest Listing {'→'}</GoldBtn>
        ) : (
          <GoldBtn onPress={run}>Start AI Quality Scan {'✨'}</GoldBtn>
        )}
        {done ? (
          <GhostBtn
            onPress={() => {
              setScanning(false);
              setDone(false);
            }}
          >
            Re-run Analysis
          </GhostBtn>
        ) : (
          <GhostBtn onPress={() => navigation.navigate('HarvestListing')}>Skip Quality Check {'→'}</GhostBtn>
        )}
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  scoreCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[6], alignItems: 'center', ...theme.shadows.sm },
  scoreCircle: { width: 128, height: 128, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.statusSuccess}18`, borderWidth: 4, borderColor: theme.colors.statusSuccess, alignItems: 'center', justifyContent: 'center', marginBottom: theme.spacing[3], flexDirection: 'row' },
  scoreValue: { fontSize: 32, fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess },
  scoreMax: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
  gradeRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  gradeGlyph: { fontSize: 18 },
  gradeText: { fontWeight: theme.typography.weights.extrabold, color: theme.colors.bluePrimary },
  scanningBlock: { alignItems: 'center', paddingVertical: theme.spacing[4], gap: theme.spacing[3] },
  scanningText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  idleGlyph: { fontSize: 40, color: '#D1D5DB', marginBottom: theme.spacing[3] },
  idleText: { fontSize: theme.typography.sizes.sm, color: '#6B7280', marginBottom: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  paramRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  paramLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: theme.flowColors.grayDark },
  paramTarget: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  paramValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess, marginRight: theme.spacing[2] },
  paramCheck: { fontSize: 14 },
});
