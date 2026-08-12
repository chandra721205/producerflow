import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface Equipment {
  id: string;
  icon: string;
  label: string;
  rate: string;
  providers: string[];
  hp: string;
}

// Source S10, lines 908-915 — screen-local (not shared with other screens).
const EQUIPMENT: Equipment[] = [
  { id: 'tractor', icon: '\u{1F69C}', label: 'Tractor', rate: '₹1,200/hr', providers: ['Agri Rental Co.', 'Punjab Farm Eq.'], hp: '35HP / 50HP / 75HP' },
  { id: 'harvester', icon: '\u{1F33E}', label: 'Combine Harvester', rate: '₹2,800/hr', providers: ['HarvestPro', 'KisanMachinery'], hp: '100HP / 140HP' },
  { id: 'thresher', icon: '⚙️', label: 'Thresher', rate: '₹800/hr', providers: ['AgroTech', 'LocalRental'], hp: '5HP / 10HP' },
  { id: 'rotavator', icon: '\u{1F504}', label: 'Rotavator', rate: '₹900/hr', providers: ['FarmEquip', 'PunjabAgri'], hp: '45HP / 60HP' },
  { id: 'sprayer', icon: '\u{1F4A6}', label: 'Power Sprayer', rate: '₹400/hr', providers: ['SprayTech', 'KisanSeva'], hp: 'Engine / Battery' },
  { id: 'drone', icon: '\u{1F681}', label: 'Drone Spraying', rate: '₹550/acre', providers: ['DroneAgri', 'SkyKisan'], hp: '10L / 16L payload' },
];

interface BookedEquipment extends Equipment {
  bookingId: number;
}

/**
 * S10 — Equipment Rental. Direct port of source's `S10` (lines 905-977).
 *
 * Preserved deliberately as source has it (not "fixed"): the booking
 * detail's Date and Duration fields are uncontrolled in source (no
 * value/onChange), and the Provider list buttons have no onClick handler
 * at all — all reproduced exactly, not wired to new state/handlers.
 *
 * Token award: flat literal `2` per booking (source line 920 hardcodes `2`
 * directly, not a named `R.*` reward constant — there is no `R.equipment`
 * in source's reward table) — reproduced as the same literal, not
 * substituted with an invented constant.
 */
export function EquipmentRentalScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks } = useFlow();
  const [selEq, setSelEq] = useState<Equipment | null>(null);
  const [booked, setBooked] = useState<BookedEquipment[]>((form.equipment as BookedEquipment[]) || []);

  const bookEquipment = () => {
    if (!selEq) return;
    const record: BookedEquipment = { ...selEq, bookingId: Date.now() };
    const next = [...booked, record];
    setBooked(next);
    upd('equipment', next);
    setSelEq(null);
    addToks(2, `Equipment: ${selEq.label}`, 'Screen 10');
  };

  return (
    <Wrap>
      <Hdr title="Equipment Rental" n={10} onBack={() => navigation.navigate('InputsPurchase')} sub="Hire farm machinery" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox
          icon={'\u{1F69C}'}
          text="TRADIE-verified equipment providers. GPS-tracked, insured, digital receipt included."
          accent={theme.flowColors.purple}
        />

        <View style={styles.grid}>
          {EQUIPMENT.map(e => (
            <TouchableOpacity
              key={e.id}
              style={[styles.tile, selEq?.id === e.id ? styles.tileSelected : null]}
              onPress={() => setSelEq(selEq?.id === e.id ? null : e)}
              activeOpacity={0.85}
            >
              <Text style={styles.tileIcon}>{e.icon}</Text>
              <Text style={styles.tileLabel}>{e.label}</Text>
              <Text style={styles.tileRate}>{e.rate}</Text>
              <Text style={styles.tileHp}>{e.hp}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {selEq ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {selEq.icon} {selEq.label} Booking
            </Text>
            <View style={styles.row2}>
              <View style={styles.col}>
                <Text style={styles.label}>Date</Text>
                {/* Uncontrolled, matching source exactly (no value/onChange in source) */}
                <TextInput placeholder="YYYY-MM-DD" style={styles.input} placeholderTextColor="#9CA3AF" />
              </View>
              <View style={styles.col}>
                <Text style={styles.label}>Duration (hrs)</Text>
                {/* Uncontrolled, matching source exactly */}
                <TextInput placeholder="e.g. 4" keyboardType="numeric" style={styles.input} placeholderTextColor="#9CA3AF" />
              </View>
            </View>
            <View>
              <Text style={styles.label}>Select Provider</Text>
              {selEq.providers.map(p => (
                // No onPress, matching source exactly (inert list in source)
                <View key={p} style={styles.providerRow}>
                  <Text style={styles.providerText}>{p}</Text>
                  <Text style={styles.providerRating}>4.7★</Text>
                </View>
              ))}
            </View>
            <GoldBtn onPress={bookEquipment}>Book {selEq.label}</GoldBtn>
          </View>
        ) : null}

        {booked.length > 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Booked Equipment ({booked.length})</Text>
            {booked.map((b, i) => (
              <View key={b.bookingId || i} style={styles.bookedRow}>
                <Text style={styles.tileIcon}>{b.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.bookedLabel}>{b.label}</Text>
                  <Text style={styles.bookedMeta}>{b.rate}</Text>
                </View>
                <Text style={styles.checkGlyph}>{'✅'}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <GoldBtn onPress={() => navigation.navigate('FinancialServices')}>Proceed to Financial Services {'→'}</GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('FinancialServices')}>Skip for Now {'→'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  tile: { width: '47%', minHeight: 100, borderRadius: theme.radius.xl, backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: 'transparent', padding: theme.spacing[4], ...theme.shadows.sm },
  tileSelected: { borderColor: theme.colors.accentGold },
  tileIcon: { fontSize: 28, marginBottom: 4 },
  tileLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  tileRate: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess, marginTop: 2 },
  tileHp: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], gap: theme.spacing[3], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  row2: { flexDirection: 'row', gap: theme.spacing[3] },
  col: { flex: 1 },
  label: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: theme.spacing[1] },
  input: { borderWidth: 1, borderColor: theme.flowColors.grayLight, borderRadius: theme.radius.lg, paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2], fontSize: theme.typography.sizes.sm, minHeight: 40, color: theme.flowColors.grayDark },
  providerRow: { flexDirection: 'row', justifyContent: 'space-between', padding: theme.spacing[2] + 2, borderRadius: theme.radius.md, borderWidth: 1, borderColor: theme.flowColors.grayLight, marginBottom: theme.spacing[1] + 2, minHeight: 40, alignItems: 'center' },
  providerText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: theme.flowColors.grayDark },
  providerRating: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  bookedRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  bookedLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  bookedMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  checkGlyph: { fontSize: 14 },
});
