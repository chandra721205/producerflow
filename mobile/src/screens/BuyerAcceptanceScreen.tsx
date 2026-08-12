import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/**
 * S28 — Buyer Acceptance. Direct port of source's `S28` (lines 2038-2082).
 * No token reward in source at this screen.
 */
export function BuyerAcceptanceScreen() {
  const navigation = useNavigation<Nav>();
  const { form } = useFlow();
  const [scanned, setScanned] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const confirmAcceptance = () => {
    setAccepted(true);
    setTimeout(() => navigation.navigate('Settlement'), 800);
  };

  const weighbridgeRows: [string, string][] = [
    ['Actual Weight', `${form.quantity || '120'} Qtl`],
    ['Grade', form.grade || 'A (Premium)'],
    ['Moisture', '12.5%'],
    ['Condition', 'Acceptable ✅'],
  ];

  return (
    <Wrap>
      <Hdr title="Buyer Acceptance" n={28} onBack={() => navigation.navigate('DeliveryTracking')} sub="QR-verified delivery confirmation" />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'✅'} text="Buyer scans your lot QR to confirm receipt. This triggers payment release from TRADIE Escrow." accent={theme.colors.statusSuccess} />

        <View style={styles.qrCard}>
          <View style={styles.qrMock}>
            <Text style={styles.qrGlyph}>{'\u{1F531}'}</Text>
          </View>
          <Text style={styles.lotId}>Lot ID: {form.lot || 'L491823'}</Text>
        </View>

        {!scanned ? (
          <GoldBtn onPress={() => setScanned(true)}>Simulate Buyer QR Scan</GoldBtn>
        ) : !accepted ? (
          <View style={{ gap: theme.spacing[4] }}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Weighbridge Confirmation</Text>
              {weighbridgeRows.map(([l, v]) => (
                <View key={l} style={styles.row}>
                  <Text style={styles.rowLabel}>{l}</Text>
                  <Text style={styles.rowValue}>{v}</Text>
                </View>
              ))}
            </View>
            <GoldBtn onPress={confirmAcceptance}>
              {'✅'} Confirm Acceptance & Release Payment
            </GoldBtn>
          </View>
        ) : (
          <View style={{ gap: theme.spacing[3] }}>
            <View style={styles.successRow}>
              <Text style={styles.successGlyph}>{'✅'}</Text>
              <Text style={styles.successText}>Accepted! Processing Escrow payment...</Text>
            </View>
            <GoldBtn onPress={() => navigation.navigate('Settlement')}>
              {'\u{1F4B3}'} Proceed to Settlement {'→'}
            </GoldBtn>
          </View>
        )}
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  qrCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[6], alignItems: 'center', ...theme.shadows.sm },
  qrMock: { width: 112, height: 112, borderRadius: theme.radius.xl, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center', marginBottom: theme.spacing[3] },
  qrGlyph: { fontSize: 56, color: '#FFFFFF' },
  lotId: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  rowLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  rowValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: '#374151' },
  successRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], padding: theme.spacing[4], borderRadius: theme.radius.lg, backgroundColor: `${theme.colors.statusSuccess}15` },
  successGlyph: { fontSize: 18 },
  successText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
});
