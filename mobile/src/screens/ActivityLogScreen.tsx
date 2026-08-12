import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import { ACTIVITY_TYPES } from '../data/producerFlowData';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface ActivityEntry {
  id: number;
  type: string;
  date: string;
  notes: string;
  cost: string;
  qty: string;
  supplier: string;
}

const EMPTY_ENTRY = { date: '', notes: '', cost: '', qty: '', supplier: '' };

/**
 * S8 — Activity Log. Direct port of source's `S8` (lines 726-807).
 *
 * Date field: source uses a native `type="date"` HTML input. No date-picker
 * dependency is installed/approved, so this is a plain text field
 * (placeholder "YYYY-MM-DD") — documented gap, not a date-picker UI.
 * Photo/QR-scan buttons remain decorative no-ops, matching source exactly.
 */
export function ActivityLogScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks } = useFlow();
  const [selType, setSelType] = useState<string | null>(null);
  const [entry, setEntry] = useState(EMPTY_ENTRY);
  const [added, setAdded] = useState<ActivityEntry[]>((form.activities as ActivityEntry[]) || []);

  const selectedType = ACTIVITY_TYPES.find(a => a.id === selType);

  const addActivity = () => {
    if (!selType) return;
    const newEntry: ActivityEntry = { type: selType, ...entry, id: Date.now() };
    const next = [...added, newEntry];
    setAdded(next);
    upd('activities', next);
    setSelType(null);
    setEntry(EMPTY_ENTRY);
    addToks(REWARDS.activity, `Activity: ${selectedType?.label}`, 'Screen 8');
  };

  return (
    <Wrap>
      <Hdr title="Activity Log" n={8} onBack={() => navigation.navigate('CropCalendar')} sub="Record all farm operations" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F4CB}'} text="Log every operation for AI insights, provenance and government subsidy eligibility." />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Select Activity Type</Text>
          <View style={styles.typeGrid}>
            {ACTIVITY_TYPES.map(a => (
              <TouchableOpacity
                key={a.id}
                onPress={() => setSelType(a.id)}
                style={[
                  styles.typeTile,
                  { borderColor: selType === a.id ? a.color : '#E5E7EB', backgroundColor: selType === a.id ? `${a.color}10` : '#FAFAFA' },
                ]}
              >
                <Text style={styles.typeIcon}>{a.icon}</Text>
                <Text style={[styles.typeLabel, { color: selType === a.id ? a.color : '#6B7280' }]}>{a.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {selType ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {selectedType?.icon} {selectedType?.label} Details
            </Text>
            <View style={styles.row2}>
              <View style={styles.col}>
                <Text style={styles.label}>Date</Text>
                <TextInput
                  value={entry.date}
                  onChangeText={t => setEntry(p => ({ ...p, date: t }))}
                  placeholder="YYYY-MM-DD"
                  style={styles.input}
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              <View style={styles.col}>
                <Text style={styles.label}>Cost (₹)</Text>
                <TextInput
                  value={entry.cost}
                  onChangeText={t => setEntry(p => ({ ...p, cost: t }))}
                  keyboardType="numeric"
                  style={styles.input}
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              <View style={styles.col}>
                <Text style={styles.label}>Quantity</Text>
                <TextInput
                  value={entry.qty}
                  onChangeText={t => setEntry(p => ({ ...p, qty: t }))}
                  style={styles.input}
                  placeholderTextColor="#9CA3AF"
                />
              </View>
              <View style={styles.col}>
                <Text style={styles.label}>Supplier</Text>
                <TextInput
                  value={entry.supplier}
                  onChangeText={t => setEntry(p => ({ ...p, supplier: t }))}
                  style={styles.input}
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>
            <TextInput
              value={entry.notes}
              onChangeText={t => setEntry(p => ({ ...p, notes: t }))}
              placeholder="Notes / AI will analyze for recommendations..."
              multiline
              numberOfLines={2}
              style={[styles.input, styles.textarea]}
              placeholderTextColor="#9CA3AF"
            />
            <View style={styles.row2}>
              <TouchableOpacity style={styles.dashedBtn} activeOpacity={0.8}>
                <Text style={styles.dashedGlyph}>{'\u{1F4F7}'}</Text>
                <Text style={styles.dashedText}>Add Photo</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.dashedBtn} activeOpacity={0.8}>
                <Text style={styles.dashedGlyph}>{'\u{1F531}'}</Text>
                <Text style={styles.dashedText}>QR Scan</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.addBtn} onPress={addActivity} activeOpacity={0.85}>
              <Text style={styles.addBtnText}>+ Add Activity</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {added.length > 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Logged ({added.length})</Text>
            {added.map((a, i) => {
              const t = ACTIVITY_TYPES.find(x => x.id === a.type);
              return (
                <View key={a.id || i} style={styles.loggedRow}>
                  <Text style={styles.typeIcon}>{t?.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.loggedLabel}>{t?.label}</Text>
                    <Text style={styles.loggedMeta}>
                      {a.date || 'No date'}
                      {a.cost ? ` · ₹${a.cost}` : ''}
                    </Text>
                  </View>
                  <Text style={styles.checkGlyph}>{'✅'}</Text>
                </View>
              );
            })}
          </View>
        ) : null}

        <GoldBtn onPress={() => navigation.navigate('InputsPurchase')} disabled={added.length === 0}>
          Proceed to Input Purchase {'→'}
        </GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('InputsPurchase')}>Skip for Now {'→'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], gap: theme.spacing[3], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  typeTile: { width: '30%', minHeight: 72, borderRadius: theme.radius.lg, borderWidth: 2, alignItems: 'center', justifyContent: 'center', padding: theme.spacing[2] },
  typeIcon: { fontSize: 22, marginBottom: 4 },
  typeLabel: { fontSize: 10, textAlign: 'center' },
  row2: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  col: { width: '47%' },
  label: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: theme.spacing[1] },
  input: { borderWidth: 1, borderColor: theme.flowColors.grayLight, borderRadius: theme.radius.lg, paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2], fontSize: theme.typography.sizes.sm, minHeight: 40, color: theme.flowColors.grayDark },
  textarea: { minHeight: 60, textAlignVertical: 'top' },
  dashedBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: theme.spacing[1] + 2, paddingVertical: theme.spacing[2] + 2, borderRadius: theme.radius.lg, borderWidth: 2, borderStyle: 'dashed', borderColor: '#D1D5DB', minHeight: 40 },
  dashedGlyph: { fontSize: 14 },
  dashedText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: '#6B7280' },
  addBtn: { backgroundColor: theme.gradients.gold.colors[0], borderRadius: theme.radius.lg, paddingVertical: theme.spacing[3], alignItems: 'center', minHeight: 44, justifyContent: 'center' },
  addBtnText: { color: theme.colors.bluePrimary, fontWeight: theme.typography.weights.bold, fontSize: theme.typography.sizes.sm },
  loggedRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  loggedLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  loggedMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  checkGlyph: { fontSize: 14 },
});
