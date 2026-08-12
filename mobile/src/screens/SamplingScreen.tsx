import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, GoldBtn, GhostBtn, Chip } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface Lab {
  name: string;
  rating: string;
  price: string;
  eta: string;
}

// Source S18, lines 1469-1473 — screen-local.
const LABS: Lab[] = [
  { name: 'NABL Certified Lab, Ludhiana', rating: '4.8★', price: '₹850', eta: '2 days' },
  { name: 'Govt. Quality Centre, Chandigarh', rating: '4.5★', price: '₹600', eta: '3 days' },
  { name: 'AgriTest Private, Delhi', rating: '4.7★', price: '₹1,100', eta: '1 day' },
];

/**
 * S18 — Quality Sampling. Direct port of source's `S18` (lines 1467-1519).
 *
 * Preserved deliberately (not "fixed"): `selLab` is chosen by the user but
 * never consulted by the "Request Lab Sampling" action — a source quirk,
 * reproduced exactly rather than wiring the selection into the request.
 */
export function SamplingScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks } = useFlow();
  const [selLab, setSelLab] = useState(0);
  const [requested, setRequested] = useState<boolean>(!!form.samplingDone);

  const requestSampling = () => {
    setRequested(true);
    upd('samplingDone', true);
    addToks(REWARDS.sampling, 'Sampling Requested', 'Screen 18');
  };

  return (
    <Wrap>
      <Hdr title="Quality Sampling" n={18} onBack={() => navigation.navigate('QRDocs')} sub="Third-party lab certification" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.infoBox}>
          <Text style={styles.infoIcon}>{'\u{1F52C}'}</Text>
          <Text style={styles.infoText}>Third-party certificates boost buyer confidence and can raise prices by 5–15%.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Select Lab</Text>
          {LABS.map((lab, i) => (
            <TouchableOpacity
              key={lab.name}
              onPress={() => setSelLab(i)}
              style={[styles.labRow, selLab === i ? styles.labRowActive : null]}
              activeOpacity={0.85}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.labName}>{lab.name}</Text>
                <Text style={styles.labMeta}>
                  {lab.rating} · {lab.eta}
                </Text>
              </View>
              <Text style={styles.labPrice}>{lab.price}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Upload Existing Certificate</Text>
          <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.8}>
            <Text style={styles.uploadGlyph}>{'\u{1F4E4}'}</Text>
            <View>
              <Text style={styles.uploadTitle}>PDF/JPG Certificate</Text>
              <Text style={styles.uploadSub}>NABL · AGMARK · FSSAI accepted</Text>
            </View>
          </TouchableOpacity>
        </View>

        {requested ? (
          <View style={styles.successRow}>
            <Text style={styles.successGlyph}>{'✅'}</Text>
            <Text style={styles.successText}>Request sent! Lab contacts you in 4 hours.</Text>
          </View>
        ) : null}

        {!requested ? (
          <>
            <View style={styles.requestBtnWrap}>
              <GoldBtn onPress={requestSampling}>Request Lab Sampling</GoldBtn>
              <View style={styles.chipOverlay}>
                <Chip amount={REWARDS.sampling} />
              </View>
            </View>
            <GhostBtn onPress={() => navigation.navigate('StorageDecision')}>Skip Sampling — Choose Storage {'→'}</GhostBtn>
          </>
        ) : (
          <GoldBtn onPress={() => navigation.navigate('StorageDecision')}>Choose Storage or Sell {'→'}</GoldBtn>
        )}
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  infoBox: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[2] + 2, padding: theme.spacing[3] + 2, borderRadius: theme.radius.xl, backgroundColor: `${theme.colors.statusSuccess}10`, borderWidth: 1, borderColor: `${theme.colors.statusSuccess}25` },
  infoIcon: { fontSize: 16 },
  infoText: { flex: 1, fontSize: theme.typography.sizes.xs, color: theme.flowColors.grayDark },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  labRow: { flexDirection: 'row', alignItems: 'center', padding: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 2, borderColor: '#E5E7EB', backgroundColor: '#FAFAFA', marginBottom: theme.spacing[2], minHeight: 64 },
  labRowActive: { borderColor: theme.colors.accentGold, backgroundColor: `${theme.colors.accentGold}08` },
  labName: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  labMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  labPrice: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginLeft: theme.spacing[2] },
  uploadBtn: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], padding: theme.spacing[4], borderWidth: 2, borderStyle: 'dashed', borderColor: '#D1D5DB', borderRadius: theme.radius.lg, minHeight: 56 },
  uploadGlyph: { fontSize: 20, color: '#9CA3AF' },
  uploadTitle: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: '#6B7280' },
  uploadSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  successRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], padding: theme.spacing[3], borderRadius: theme.radius.xl, backgroundColor: `${theme.colors.statusSuccess}15` },
  successGlyph: { fontSize: 18 },
  successText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.semibold, color: theme.colors.statusSuccess },
  requestBtnWrap: { position: 'relative' },
  chipOverlay: { position: 'absolute', right: theme.spacing[3], top: '50%', marginTop: -8 },
});
