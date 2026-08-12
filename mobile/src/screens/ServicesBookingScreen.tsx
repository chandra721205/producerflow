import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface ServiceCategory {
  id: string;
  label: string;
  icon: string;
  services: string[];
}

// Source S12, lines 117-124 (SVC_CATS) — screen-local.
const SERVICE_CATEGORIES: ServiceCategory[] = [
  { id: 'landprep', label: 'Land Prep', icon: '\u{1F69C}', services: ['Ploughing', 'Rotavator', 'Levelling'] },
  { id: 'spraying', label: 'Spraying', icon: '\u{1F4A6}', services: ['Tractor Spray', 'Drone Spray', 'Manual'] },
  { id: 'harvesting', label: 'Harvesting', icon: '\u{1F33E}', services: ['Combine Harvester', 'Thresher', 'Manual'] },
  { id: 'lab_svc', label: 'Lab Testing', icon: '\u{1F52C}', services: ['NABL Lab', 'Govt. Lab', 'Private Lab'] },
  { id: 'transport_svc', label: 'Transport', icon: '\u{1F69B}', services: ['Truck Hire', 'Mini Truck', 'Tempo'] },
  { id: 'storage_svc', label: 'Cold Storage', icon: '\u{1F3ED}', services: ['Govt. Warehouse', 'Private Cold Store'] },
  { id: 'financial', label: 'Finance', icon: '\u{1F3E6}', services: ['Crop Loan', 'KCC', 'Warehouse Loan'] },
  { id: 'advisory', label: 'AI Advisory', icon: '\u{1F916}', services: ['Crop Planning', 'Market Advisory'] },
];

interface BookedService {
  id: number;
  category: string;
  service: string;
  date: string;
  qty: string;
}

/**
 * S12 — Services Booking. Direct port of source's `S12` (lines 1050-1123).
 * Date field is plain text (no date-picker dependency), matching the S8/S10
 * pattern already established.
 */
export function ServicesBookingScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks } = useFlow();
  const [selCat, setSelCat] = useState<string | null>(null);
  const [svcData, setSvcData] = useState({ date: '', qty: '' });
  const [booked, setBooked] = useState<BookedService[]>((form.services as BookedService[]) || []);

  const cat = SERVICE_CATEGORIES.find(c => c.id === selCat);

  const bookService = (svc: string) => {
    const record: BookedService = { category: selCat as string, service: svc, ...svcData, id: Date.now() };
    const next = [...booked, record];
    setBooked(next);
    upd('services', next);
    setSelCat(null);
    setSvcData({ date: '', qty: '' });
    addToks(REWARDS.service, `Service: ${svc}`, 'Screen 12');
  };

  return (
    <Wrap>
      <Hdr title="Services Booking" n={12} onBack={() => navigation.navigate('FinancialServices')} sub="Book farm services & advisory" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F6E0}\u{FE0F}'} text="TRADIE-verified service providers. GPS-tracked, insured, digital invoice." accent={theme.flowColors.purple} />

        {!selCat ? (
          <View style={styles.grid}>
            {SERVICE_CATEGORIES.map(c => (
              <TouchableOpacity key={c.id} style={styles.tile} onPress={() => setSelCat(c.id)} activeOpacity={0.85}>
                <Text style={styles.tileIcon}>{c.icon}</Text>
                <View>
                  <Text style={styles.tileLabel}>{c.label}</Text>
                  <Text style={styles.tileMeta}>{c.services.length} options</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View>
            <TouchableOpacity onPress={() => setSelCat(null)} style={styles.backRow}>
              <Text style={styles.backText}>
                {'‹'} {cat?.icon} {cat?.label}
              </Text>
            </TouchableOpacity>
            <View style={styles.card}>
              <View style={styles.row2}>
                <View style={styles.col}>
                  <Text style={styles.label}>Date</Text>
                  <TextInput
                    value={svcData.date}
                    onChangeText={t => setSvcData(p => ({ ...p, date: t }))}
                    placeholder="YYYY-MM-DD"
                    style={styles.input}
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
                <View style={styles.col}>
                  <Text style={styles.label}>Area</Text>
                  <TextInput
                    value={svcData.qty}
                    onChangeText={t => setSvcData(p => ({ ...p, qty: t }))}
                    placeholder="e.g. 5 acres"
                    style={styles.input}
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
              </View>
              <View style={styles.serviceList}>
                {cat?.services.map(svc => (
                  <TouchableOpacity key={svc} style={styles.serviceRow} onPress={() => bookService(svc)} activeOpacity={0.85}>
                    <Text style={styles.serviceText}>{svc}</Text>
                    <View style={styles.bookBadge}>
                      <Text style={styles.bookBadgeText}>Book</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        )}

        {booked.length > 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Booked ({booked.length})</Text>
            {booked.map((b, i) => {
              const c = SERVICE_CATEGORIES.find(x => x.id === b.category);
              return (
                <View key={b.id || i} style={styles.bookedRow}>
                  <Text style={styles.tileIcon}>{c?.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.bookedLabel}>{b.service}</Text>
                    <Text style={styles.bookedMeta}>{b.date || 'Date TBD'}</Text>
                  </View>
                  <Text style={styles.checkGlyph}>{'✅'}</Text>
                </View>
              );
            })}
          </View>
        ) : null}

        <GoldBtn onPress={() => navigation.navigate('MediaCapture')}>Proceed to Media Capture {'→'}</GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('MediaCapture')}>Skip for Now {'→'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  tile: { width: '47%', minHeight: 88, borderRadius: theme.radius.xl, backgroundColor: '#FFFFFF', padding: theme.spacing[4], gap: theme.spacing[2], ...theme.shadows.sm },
  tileIcon: { fontSize: 28 },
  tileLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  tileMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  backRow: { marginBottom: theme.spacing[3] },
  backText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.colors.bluePrimary },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], gap: theme.spacing[3], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  row2: { flexDirection: 'row', gap: theme.spacing[3] },
  col: { flex: 1 },
  label: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: theme.spacing[1] },
  input: { borderWidth: 1, borderColor: theme.flowColors.grayLight, borderRadius: theme.radius.lg, paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2], fontSize: theme.typography.sizes.sm, minHeight: 40, color: theme.flowColors.grayDark },
  serviceList: { gap: theme.spacing[2] },
  serviceRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.flowColors.grayLight, minHeight: 44 },
  serviceText: { fontSize: theme.typography.sizes.sm, color: theme.flowColors.grayDark },
  bookBadge: { paddingHorizontal: theme.spacing[2], paddingVertical: 4, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.statusSuccess}15` },
  bookBadgeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
  bookedRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  bookedLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  bookedMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  checkGlyph: { fontSize: 14 },
});
