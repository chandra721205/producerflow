import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface FinancialService {
  id: string;
  icon: string;
  label: string;
  limit: string;
  rate: string;
  badge: string | null;
  color: string;
}

// Source S11, lines 984-990 — screen-local.
const SERVICES: FinancialService[] = [
  { id: 'kcc', icon: '\u{1F4B3}', label: 'Kisan Credit Card (KCC)', limit: 'Up to ₹3 Lakh', rate: '7% p.a.', badge: 'Govt', color: theme.colors.bluePrimary },
  { id: 'crop_loan', icon: '\u{1F33E}', label: 'Crop Loan', limit: 'Up to ₹5 Lakh', rate: '9% p.a.', badge: null, color: theme.colors.statusSuccess },
  { id: 'wrl', icon: '\u{1F3ED}', label: 'Warehouse Receipt Loan', limit: 'Up to 70% of value', rate: '10% p.a.', badge: 'New', color: theme.flowColors.purple },
  { id: 'pmkisan', icon: '\u{1F1EE}\u{1F1F3}', label: 'PM-KISAN Benefit', limit: '₹6,000/year', rate: 'Free', badge: 'Govt', color: theme.colors.accentGoldDark },
  { id: 'pmfby', icon: '\u{1F6E1}\u{FE0F}', label: 'PMFBY Insurance', limit: 'Full crop coverage', rate: '2% premium', badge: 'Govt', color: '#EC4899' },
  { id: 'subsidy', icon: '\u{1F4CB}', label: 'Input Subsidy', limit: 'Seed/Fertilizer subsidy', rate: 'Free', badge: 'Govt', color: theme.colors.statusError },
];

const KYC_SNAPSHOT: [string, string][] = [
  ['Aadhaar', 'XXXX-XXXX-4521'],
  ['PAN', 'XXXXX1234X'],
  ['Bank A/C', '•••• 4521'],
  ['Land Records', 'Uploaded'],
];

/**
 * S11 — Financial Services. Direct port of source's `S11` (lines 979-1047).
 *
 * Preserved deliberately (not "fixed"): the Apply flow's `applied` state is
 * purely local and is NOT written to `form` — source declares
 * `form.financialApp` in its schema but never reads/writes it anywhere,
 * confirmed dead in the Phase 3A audit. Not wired here either.
 */
export function FinancialServicesScreen() {
  const navigation = useNavigation<Nav>();
  const [selSvc, setSelSvc] = useState<string | null>(null);
  const [applied, setApplied] = useState(false);

  return (
    <Wrap>
      <Hdr title="Financial Services" n={11} onBack={() => navigation.navigate('EquipmentRental')} sub="Loans, insurance & government schemes" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox
          icon={'\u{1F3E6}'}
          text="Access government schemes, crop loans, and insurance directly. KYC-verified application in minutes."
        />

        <View style={styles.list}>
          {SERVICES.map(s => {
            const expanded = selSvc === s.id;
            return (
              <TouchableOpacity
                key={s.id}
                style={[styles.card, { borderColor: expanded ? s.color : 'transparent' }]}
                onPress={() => setSelSvc(expanded ? null : s.id)}
                activeOpacity={0.85}
              >
                <View style={styles.cardRow}>
                  <Text style={styles.cardIcon}>{s.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <View style={styles.cardHeaderRow}>
                      <Text style={styles.cardLabel}>{s.label}</Text>
                      {s.badge ? (
                        <View style={[styles.badge, { backgroundColor: `${s.color}20` }]}>
                          <Text style={[styles.badgeText, { color: s.color }]}>{s.badge}</Text>
                        </View>
                      ) : null}
                    </View>
                    <Text style={styles.cardLimit}>{s.limit}</Text>
                  </View>
                  <Text style={[styles.cardRate, { color: s.color }]}>{s.rate}</Text>
                </View>

                {expanded ? (
                  <View style={styles.expanded}>
                    <View style={styles.kycGrid}>
                      {KYC_SNAPSHOT.map(([l, v]) => (
                        <View key={l} style={styles.kycTile}>
                          <Text style={styles.kycLabel}>{l}</Text>
                          <Text style={styles.kycValue}>{v}</Text>
                        </View>
                      ))}
                    </View>
                    {!applied ? (
                      <TouchableOpacity style={styles.applyBtn} onPress={() => setApplied(true)} activeOpacity={0.85}>
                        <Text style={styles.applyBtnText}>Apply Now — 2 Minutes</Text>
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.successRow}>
                        <Text style={styles.successGlyph}>{'✅'}</Text>
                        <Text style={styles.successText}>Application submitted! Ref: TRD{Date.now().toString().slice(-6)}</Text>
                      </View>
                    )}
                  </View>
                ) : null}
              </TouchableOpacity>
            );
          })}
        </View>

        <GoldBtn onPress={() => navigation.navigate('ServicesBooking')}>Proceed to Services {'→'}</GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('ServicesBooking')}>Skip for Now {'→'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  list: { gap: theme.spacing[3] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], borderWidth: 2, minHeight: 72, ...theme.shadows.sm },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[3] },
  cardIcon: { fontSize: 28 },
  cardHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  cardLabel: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  cardLimit: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: 2 },
  cardRate: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.extrabold },
  badge: { paddingHorizontal: theme.spacing[2], paddingVertical: 1, borderRadius: theme.radius.full },
  badgeText: { fontSize: 10, fontWeight: theme.typography.weights.bold },
  expanded: { marginTop: theme.spacing[3], paddingTop: theme.spacing[3], borderTopWidth: 1, borderTopColor: '#F3F4F6', gap: theme.spacing[2] },
  kycGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  kycTile: { width: '47%', backgroundColor: '#F9FAFB', borderRadius: theme.radius.md, padding: theme.spacing[2] },
  kycLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  kycValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  applyBtn: { backgroundColor: theme.gradients.gold.colors[0], borderRadius: theme.radius.lg, paddingVertical: theme.spacing[2] + 2, alignItems: 'center', minHeight: 40, justifyContent: 'center' },
  applyBtnText: { color: theme.colors.bluePrimary, fontWeight: theme.typography.weights.bold, fontSize: theme.typography.sizes.xs },
  successRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], padding: theme.spacing[2], borderRadius: theme.radius.md, backgroundColor: `${theme.colors.statusSuccess}15` },
  successGlyph: { fontSize: 14 },
  successText: { flex: 1, fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.colors.statusSuccess },
});
