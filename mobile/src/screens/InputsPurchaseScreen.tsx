import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import { INPUT_CATEGORIES } from '../data/producerFlowData';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface InputPurchase {
  id: number;
  category: string;
  item: string;
  supplier: string;
  brand: string;
  qty: string;
  price: string;
  gst: string;
  invoice: string;
  batch: string;
}

const EMPTY_INPUT = { supplier: '', brand: '', qty: '', price: '', gst: '', invoice: '', batch: '' };
const FIELD_LABELS: [keyof typeof EMPTY_INPUT, string][] = [
  ['supplier', 'Supplier'],
  ['brand', 'Brand'],
  ['qty', 'Quantity'],
  ['price', 'Price (₹)'],
  ['gst', 'GST %'],
  ['batch', 'Batch No.'],
];

/**
 * S9 — Input Purchase. Direct port of source's `S9` (lines 810-902).
 * All 6 detail fields (Supplier/Brand/Qty/Price/GST/Batch) are plain text
 * inputs in source, with no numeric-type differentiation despite Price/GST
 * being numeric concepts — preserved exactly, not "improved" with
 * `keyboardType="numeric"`.
 */
export function InputsPurchaseScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks } = useFlow();
  const [selCat, setSelCat] = useState<string | null>(null);
  const [selItem, setSelItem] = useState('');
  const [inp, setInp] = useState(EMPTY_INPUT);
  const [purchases, setPurchases] = useState<InputPurchase[]>((form.inputs as InputPurchase[]) || []);

  const cat = INPUT_CATEGORIES.find(c => c.id === selCat);

  const addInput = () => {
    if (!selCat || !selItem) return;
    const record: InputPurchase = { category: selCat, item: selItem, ...inp, id: Date.now() };
    const next = [...purchases, record];
    setPurchases(next);
    upd('inputs', next);
    setSelCat(null);
    setSelItem('');
    setInp(EMPTY_INPUT);
    addToks(REWARDS.input, `Input: ${selItem}`, 'Screen 9');
  };

  return (
    <Wrap>
      <Hdr title="Input Purchase" n={9} onBack={() => navigation.navigate('ActivityLog')} sub="Seeds, fertilizers, pesticides" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox
          icon={'\u{1F9EA}'}
          text="Record all inputs for cost tracking, subsidy claims, and supply chain transparency."
          accent={theme.colors.statusSuccess}
        />

        {!selCat ? (
          <View style={styles.catGrid}>
            {INPUT_CATEGORIES.map(c => (
              <TouchableOpacity key={c.id} style={styles.catTile} onPress={() => setSelCat(c.id)} activeOpacity={0.85}>
                <Text style={styles.catIcon}>{c.icon}</Text>
                <Text style={styles.catLabel}>{c.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View>
            <TouchableOpacity onPress={() => setSelCat(null)} style={styles.catBackRow}>
              <Text style={styles.catBackText}>
                {'‹'} {cat?.icon} {cat?.label}
              </Text>
            </TouchableOpacity>

            <View style={styles.card}>
              <Text style={styles.label}>Select Item</Text>
              <View style={styles.chipWrap}>
                {cat?.items.map(item => (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setSelItem(item)}
                    style={[styles.chip, selItem === item ? styles.chipActive : null]}
                  >
                    <Text style={[styles.chipText, selItem === item ? styles.chipTextActive : null]}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {selItem ? (
                <>
                  <View style={styles.row2}>
                    {FIELD_LABELS.map(([key, label]) => (
                      <View key={key} style={styles.col}>
                        <Text style={styles.label}>{label}</Text>
                        <TextInput
                          value={inp[key]}
                          onChangeText={t => setInp(p => ({ ...p, [key]: t }))}
                          style={styles.input}
                          placeholderTextColor="#9CA3AF"
                        />
                      </View>
                    ))}
                  </View>
                  <View style={styles.invoiceRow}>
                    <TextInput
                      value={inp.invoice}
                      onChangeText={t => setInp(p => ({ ...p, invoice: t }))}
                      placeholder="Invoice Number"
                      style={[styles.input, { flex: 1 }]}
                      placeholderTextColor="#9CA3AF"
                    />
                    <TouchableOpacity style={styles.cameraBtn} activeOpacity={0.8}>
                      <Text style={styles.cameraGlyph}>{'\u{1F4F7}'}</Text>
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity style={styles.recordBtn} onPress={addInput} activeOpacity={0.85}>
                    <Text style={styles.recordBtnText}>+ Record Input</Text>
                  </TouchableOpacity>
                </>
              ) : null}
            </View>
          </View>
        )}

        {purchases.length > 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Recorded ({purchases.length})</Text>
            {purchases.map((p, i) => {
              const c = INPUT_CATEGORIES.find(x => x.id === p.category);
              return (
                <View key={p.id || i} style={styles.recordedRow}>
                  <Text style={styles.catIcon}>{c?.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.recordedLabel}>{p.item}</Text>
                    <Text style={styles.recordedMeta}>
                      {p.supplier || '—'}
                      {p.price ? ` · ₹${p.price}` : ''}
                    </Text>
                  </View>
                </View>
              );
            })}
          </View>
        ) : null}

        <GoldBtn onPress={() => navigation.navigate('EquipmentRental')}>Proceed to Equipment & Rental {'→'}</GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('EquipmentRental')}>Skip for Now {'→'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  catGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  catTile: { width: '30%', minHeight: 88, borderRadius: theme.radius.xl, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', padding: theme.spacing[3], ...theme.shadows.sm },
  catIcon: { fontSize: 30, marginBottom: 4 },
  catLabel: { fontSize: 10, color: '#6B7280', textAlign: 'center' },
  catBackRow: { marginBottom: theme.spacing[3] },
  catBackText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.colors.bluePrimary },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], gap: theme.spacing[3], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  label: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: theme.spacing[1] },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  chip: { paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2], borderRadius: theme.radius.full, backgroundColor: '#F3F4F6', minHeight: 32, justifyContent: 'center' },
  chipActive: { backgroundColor: theme.colors.statusSuccess },
  chipText: { fontSize: theme.typography.sizes.xs, color: '#6B7280' },
  chipTextActive: { color: '#FFFFFF' },
  row2: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  col: { width: '47%' },
  input: { borderWidth: 1, borderColor: theme.flowColors.grayLight, borderRadius: theme.radius.lg, paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2], fontSize: theme.typography.sizes.sm, minHeight: 40, color: theme.flowColors.grayDark },
  invoiceRow: { flexDirection: 'row', gap: theme.spacing[2] },
  cameraBtn: { width: 40, height: 40, borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.flowColors.grayLight, alignItems: 'center', justifyContent: 'center' },
  cameraGlyph: { fontSize: 14 },
  recordBtn: { backgroundColor: theme.gradients.gold.colors[0], borderRadius: theme.radius.lg, paddingVertical: theme.spacing[3], alignItems: 'center', minHeight: 44, justifyContent: 'center' },
  recordBtnText: { color: theme.colors.bluePrimary, fontWeight: theme.typography.weights.bold, fontSize: theme.typography.sizes.sm },
  recordedRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  recordedLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  recordedMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
});
