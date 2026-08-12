import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, Chip } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const TRANSPORT_FLAT = 8500;

/**
 * S29 — Settlement & Payment. Direct port of source's `S29`
 * (lines 2084-2137). `done` is seeded from the persisted `form.paymentDone`
 * (source line 2086) — already safe against re-award on remount, like
 * S16/S18's pattern. `screenToksRef` (screen 29) is layered on top anyway,
 * matching the defense-in-depth applied to every other S21-S34 reward
 * screen, so the safety story is uniform and easy to audit.
 */
export function SettlementScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks, screenToksRef } = useFlow();
  const [done, setDone] = useState<boolean>(form.paymentDone);

  const gross = form.saleAmount || 258000;
  const comm = Math.round(gross * 0.02);
  const plat = Math.round(gross * 0.005);
  const net = gross - comm - plat - TRANSPORT_FLAT;

  const breakdownRows: [string, string][] = [
    ['Gross Sale', `₹${gross.toLocaleString('en-IN')}`],
    ['Commission (2%)', `-₹${comm.toLocaleString('en-IN')}`],
    ['Platform Fee (0.5%)', `-₹${plat.toLocaleString('en-IN')}`],
    ['Transport', `-₹${TRANSPORT_FLAT.toLocaleString('en-IN')}`],
  ];

  const bankRows: [string, string][] = [
    ['Account Name', 'Rajesh Kumar'],
    ['Account No.', '•••• •••• 4521'],
    ['IFSC', 'SBI0001234'],
    ['Bank', 'SBI, Ludhiana'],
  ];

  const confirmPayment = () => {
    setDone(true);
    upd('paymentDone', true);
    if (!screenToksRef.current.has(29)) {
      screenToksRef.current.add(29);
      addToks(REWARDS.payment, 'Payment Received', 'Screen 29');
    }
    setTimeout(() => navigation.navigate('Ledger'), 1000);
  };

  return (
    <Wrap>
      <Hdr title="Settlement & Payment" n={29} onBack={() => navigation.navigate('BuyerAcceptance')} sub="TRADIE Escrow release" />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F3E6}'} text="TRADIE Escrow securely releases payment after buyer acceptance and quality confirmation." accent={theme.colors.statusSuccess} />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Breakdown</Text>
          {breakdownRows.map(([l, v]) => (
            <View key={l} style={styles.row}>
              <Text style={styles.rowLabel}>{l}</Text>
              <Text style={[styles.rowValue, { color: theme.colors.statusError }]}>{v}</Text>
            </View>
          ))}
          <View style={styles.netBox}>
            <Text style={styles.netLabel}>Net Payout to Your Bank</Text>
            <Text style={styles.netValue}>₹{net.toLocaleString('en-IN')}</Text>
            <Text style={styles.netSub}>Direct IMPS · 2–4 hours</Text>
          </View>
        </View>

        <View style={styles.card}>
          {bankRows.map(([l, v]) => (
            <View key={l} style={styles.row}>
              <Text style={styles.rowLabel}>{l}</Text>
              <Text style={styles.rowValue}>{v}</Text>
            </View>
          ))}
        </View>

        {!done ? (
          <View style={styles.confirmBtnWrap}>
            <GoldBtn onPress={confirmPayment}>
              {'\u{1F4B3}'} Confirm & Receive Payment
            </GoldBtn>
            <View style={styles.chipOverlay}>
              <Chip amount={REWARDS.payment} />
            </View>
          </View>
        ) : (
          <View style={{ gap: theme.spacing[3] }}>
            <View style={styles.successBox}>
              <Text style={styles.successGlyph}>{'✅'}</Text>
              <Text style={styles.successText}>Payment processing! Arrives in 2–4 hours.</Text>
            </View>
            <GoldBtn onPress={() => navigation.navigate('Ledger')}>
              {'\u{1F4D6}'} View Ledger & Reports {'→'}
            </GoldBtn>
          </View>
        )}
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  rowLabel: { fontSize: theme.typography.sizes.xs, color: '#6B7280' },
  rowValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: '#374151' },
  netBox: { marginTop: theme.spacing[4], padding: theme.spacing[4], borderRadius: theme.radius.xl, alignItems: 'center', backgroundColor: `${theme.colors.statusSuccess}12`, borderWidth: 1, borderColor: `${theme.colors.statusSuccess}30` },
  netLabel: { fontSize: theme.typography.sizes.xs, color: '#6B7280', marginBottom: 2 },
  netValue: { fontSize: theme.typography.sizes['3xl'], fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess },
  netSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: 2 },
  confirmBtnWrap: { position: 'relative' },
  chipOverlay: { position: 'absolute', right: theme.spacing[3], top: '50%', marginTop: -8 },
  successBox: { alignItems: 'center', padding: theme.spacing[4], borderRadius: theme.radius.lg, backgroundColor: `${theme.colors.statusSuccess}15` },
  successGlyph: { fontSize: 28, marginBottom: theme.spacing[1] },
  successText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess, textAlign: 'center' },
});
