import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, GoldBtn } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const OTP_LENGTH = 6;

/**
 * S24 — Sale Confirmation & OTP. Direct port of source's `S24`
 * (lines 1818-1894). Commission (2%) and Platform Fee (0.5%) math, the OTP
 * box behavior, and the terms checkbox are reproduced exactly.
 *
 * Reward guarded by `screenToksRef` (same mechanism as S3/S4 and the Phase
 * 3D S13/S14 hardening) — source's own `done` gate is local-only, so
 * without this guard, navigating back to this screen after confirming and
 * pressing "Confirm Sale" again would re-award. Amount/reason/UI unchanged.
 */
export function SaleConfirmScreen() {
  const navigation = useNavigation<Nav>();
  const { form, addToks, screenToksRef } = useFlow();
  const [otp, setOtp] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(false);
  const [done, setDone] = useState(false);

  const gross = form.saleAmount || 258000;
  const comm = Math.round(gross * 0.02);
  const plat = Math.round(gross * 0.005);
  const net = gross - comm - plat;

  const summaryRows: [string, string, string | undefined][] = [
    ['Commodity', form.commodity?.commodity || 'Wheat', undefined],
    ['Buyer', form.buyer || 'GreenCrop Traders', undefined],
    ['Gross Amount', `₹${gross.toLocaleString('en-IN')}`, theme.colors.statusSuccess],
    ['Commission (2%)', `-₹${comm.toLocaleString('en-IN')}`, theme.colors.statusError],
    ['Platform Fee (0.5%)', `-₹${plat.toLocaleString('en-IN')}`, theme.colors.statusError],
  ];

  const setOtpDigit = (i: number, v: string) => {
    const chars = otp.split('');
    chars[i] = v;
    setOtp(chars.join(''));
  };

  const confirmSale = () => {
    setDone(true);
    if (!screenToksRef.current.has(24)) {
      screenToksRef.current.add(24);
      addToks(REWARDS.trade, 'Sale Confirmed', 'Screen 24');
    }
    setTimeout(() => navigation.navigate('CommissionAgent'), 900);
  };

  return (
    <Wrap>
      <Hdr title="Sale Confirmation" n={24} onBack={() => navigation.navigate('Negotiation')} sub="OTP-secured transaction" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Summary</Text>
          {summaryRows.map(([l, v, c]) => (
            <View key={l} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{l}</Text>
              <Text style={[styles.summaryValue, c ? { color: c } : null]}>{v}</Text>
            </View>
          ))}
          <View style={styles.netRow}>
            <Text style={styles.netLabel}>Net Payout</Text>
            <Text style={styles.netValue}>₹{net.toLocaleString('en-IN')}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.otpTitle}>OTP Verification</Text>
          <Text style={styles.otpSub}>Sent to +91 98765 XXXXX</Text>
          {!sent ? (
            <TouchableOpacity style={styles.sendOtpBtn} onPress={() => setSent(true)} activeOpacity={0.85}>
              <Text style={styles.sendOtpText}>Send OTP</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.otpRow}>
              {Array.from({ length: OTP_LENGTH }, (_, i) => (
                <TextInput
                  key={i}
                  value={otp[i] || ''}
                  onChangeText={v => setOtpDigit(i, v)}
                  maxLength={1}
                  keyboardType="numeric"
                  style={[styles.otpBox, { borderColor: otp[i] ? theme.colors.accentGold : theme.flowColors.grayLight }]}
                />
              ))}
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.agreeRow} onPress={() => setAgreed(!agreed)} activeOpacity={0.85}>
          <View style={[styles.checkbox, { borderColor: agreed ? theme.colors.accentGold : '#D1D5DB', backgroundColor: agreed ? theme.colors.accentGold : '#FFFFFF' }]}>
            {agreed ? <Text style={styles.checkGlyph}>{'✓'}</Text> : null}
          </View>
          <Text style={styles.agreeText}>I agree to TRADIE Trade Terms & confirm sale details are correct.</Text>
        </TouchableOpacity>

        {!done ? (
          <>
            <GoldBtn onPress={confirmSale} disabled={!agreed}>
              {'\u{1F512}'} Confirm Sale
            </GoldBtn>
            {!agreed ? <Text style={styles.hintText}>Please accept the terms above to confirm</Text> : null}
          </>
        ) : (
          <View style={{ gap: theme.spacing[3] }}>
            <View style={styles.successRow}>
              <Text style={styles.successGlyph}>{'✅'}</Text>
              <Text style={styles.successText}>Sale Confirmed! Setting up agent...</Text>
            </View>
            <GoldBtn onPress={() => navigation.navigate('CommissionAgent')}>Continue to Agent Setup {'→'}</GoldBtn>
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
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: theme.spacing[1] + 2, borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  summaryLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  summaryValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  netRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: theme.spacing[3], paddingTop: theme.spacing[3], borderTopWidth: 2, borderTopColor: '#F3F4F6' },
  netLabel: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  netValue: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess },
  otpTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[1] },
  otpSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: theme.spacing[3] },
  sendOtpBtn: { paddingVertical: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 2, borderColor: theme.colors.accentGold, alignItems: 'center', minHeight: 44, justifyContent: 'center' },
  sendOtpText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.accentGoldDark },
  otpRow: { flexDirection: 'row', gap: theme.spacing[2], justifyContent: 'space-between' },
  otpBox: { width: 40, height: 48, textAlign: 'center', borderRadius: theme.radius.lg, borderWidth: 2, fontSize: theme.typography.sizes.base, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  agreeRow: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[3], padding: theme.spacing[3], borderRadius: theme.radius.lg, backgroundColor: '#FFFFFF', minHeight: 56, ...theme.shadows.sm },
  checkbox: { width: 20, height: 20, borderRadius: theme.radius.sm, borderWidth: 2, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  checkGlyph: { fontSize: 12, color: '#FFFFFF', fontWeight: '700' },
  agreeText: { flex: 1, fontSize: theme.typography.sizes.xs, color: '#6B7280' },
  hintText: { textAlign: 'center', fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  successRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], padding: theme.spacing[4], borderRadius: theme.radius.lg, backgroundColor: `${theme.colors.statusSuccess}15` },
  successGlyph: { fontSize: 18 },
  successText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
});
