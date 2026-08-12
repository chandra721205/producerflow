import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, GoldBtn } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface Step {
  label: string;
  done: boolean;
  time: string;
  active?: boolean;
}

// Source S27, lines 1997-2003 — all hardcoded, static demo timeline.
const STEPS: Step[] = [
  { label: 'Loaded at Farm', done: true, time: 'Today 7:30 AM' },
  { label: 'In Transit', done: true, time: 'Today 9:00 AM', active: true },
  { label: 'Arrived at Destination', done: false, time: 'Est. 11:30 AM' },
  { label: 'Buyer Inspection', done: false, time: 'Pending' },
  { label: 'Quality Confirmed', done: false, time: 'Pending' },
];

/**
 * S27 — Delivery Tracking. Direct port of source's `S27` (lines
 * 1995-2036). Reward guarded by `screenToksRef` (same mechanism as S3/S4
 * and the Phase 3D S13/S14 hardening) — source's single "Confirm Delivery"
 * button has no completion gate at all, so without this guard, navigating
 * back here and pressing it again would re-award every time.
 */
export function DeliveryTrackingScreen() {
  const navigation = useNavigation<Nav>();
  const { addToks, screenToksRef } = useFlow();

  const confirmDelivery = () => {
    if (!screenToksRef.current.has(27)) {
      screenToksRef.current.add(27);
      addToks(REWARDS.delivery, 'Delivery Tracked', 'Screen 27');
    }
    navigation.navigate('BuyerAcceptance');
  };

  return (
    <Wrap>
      <Hdr title="Delivery Tracking" n={27} onBack={() => navigation.navigate('Transport')} sub="Real-time GPS shipment status" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.statusBanner}>
          <Text style={styles.statusGlyph}>{'\u{1F69A}'}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.statusLabel}>LIVE STATUS</Text>
            <Text style={styles.statusTitle}>In Transit — 23 km to destination</Text>
            <Text style={styles.statusSub}>ETA: 11:30 AM today</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Shipment Timeline</Text>
          {STEPS.map((step, i) => (
            <View key={step.label} style={styles.stepRow}>
              <View style={styles.stepDotCol}>
                <View
                  style={[
                    styles.stepDot,
                    { backgroundColor: step.done ? theme.colors.statusSuccess : step.active ? theme.colors.accentGold : '#E5E7EB' },
                  ]}
                >
                  {step.done ? <Text style={styles.stepCheck}>{'✓'}</Text> : null}
                </View>
                {i < STEPS.length - 1 ? (
                  <View style={[styles.stepLine, { backgroundColor: step.done ? theme.colors.statusSuccess : '#E5E7EB' }]} />
                ) : null}
              </View>
              <View style={styles.stepTextCol}>
                <Text style={[styles.stepLabel, { color: step.done ? theme.colors.statusSuccess : step.active ? theme.colors.accentGoldDark : '#9CA3AF' }]}>
                  {step.label}
                </Text>
                <Text style={styles.stepTime}>{step.time}</Text>
              </View>
            </View>
          ))}
        </View>

        <GoldBtn onPress={confirmDelivery}>Confirm Delivery & Buyer Acceptance {'→'}</GoldBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  statusBanner: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], padding: theme.spacing[4], borderRadius: theme.radius.xl, backgroundColor: theme.gradients.blue.colors[0] },
  statusGlyph: { fontSize: 26 },
  statusLabel: { fontSize: theme.typography.sizes.xs, color: '#BFDBFE', letterSpacing: 1, textTransform: 'uppercase' },
  statusTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: '#FFFFFF' },
  statusSub: { fontSize: theme.typography.sizes.xs, color: '#BFDBFE' },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[4] },
  stepRow: { flexDirection: 'row', gap: theme.spacing[3], marginBottom: theme.spacing[3] },
  stepDotCol: { alignItems: 'center' },
  stepDot: { width: 20, height: 20, borderRadius: theme.radius.full, alignItems: 'center', justifyContent: 'center' },
  stepCheck: { fontSize: 10, color: '#FFFFFF', fontWeight: '700' },
  stepLine: { width: 2, flex: 1, minHeight: 16, marginTop: theme.spacing[1] },
  stepTextCol: { flex: 1 },
  stepLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold },
  stepTime: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
});
