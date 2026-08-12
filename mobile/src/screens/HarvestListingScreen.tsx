import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import { aiPrice } from '../data/producerFlowData';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const GRADES = ['A (Premium)', 'B (Standard)', 'C (Below Average)'];
const PACKAGING_OPTIONS = ['Jute 50kg', 'PP 50kg', 'HDPE 40kg', 'Loose (Bulk)'];

/**
 * S15 — Harvest Listing. Direct port of source's `S15` (lines 1258-1313).
 */
export function HarvestListingScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks } = useFlow();

  const createLot = () => {
    addToks(REWARDS.harvest, 'Harvest Listed', 'Screen 15');
    navigation.navigate('LotTokenize');
  };

  return (
    <Wrap>
      <Hdr title="Harvest Listing" n={15} onBack={() => navigation.navigate('AIQuality')} sub="Enter harvest details" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F33E}'} text="On-chain harvest record for transparent provenance and fair market pricing." accent={theme.colors.statusSuccess} />

        <View style={styles.card}>
          <View style={styles.row2}>
            <View style={styles.col}>
              <Text style={styles.label}>Quantity (Qtl)</Text>
              <TextInput
                value={form.quantity}
                onChangeText={t => upd('quantity', t)}
                placeholder="e.g. 120"
                keyboardType="numeric"
                style={styles.input}
                placeholderTextColor="#9CA3AF"
              />
            </View>
            <View style={styles.col}>
              <Text style={styles.label}>Harvest Date</Text>
              <TextInput
                value={form.harvestDate}
                onChangeText={t => upd('harvestDate', t)}
                placeholder="YYYY-MM-DD"
                style={styles.input}
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          <View>
            <Text style={styles.label}>Quality Grade</Text>
            {GRADES.map(g => (
              <TouchableOpacity key={g} onPress={() => upd('grade', g)} style={styles.radioRow} activeOpacity={0.8}>
                <View style={[styles.radioOuter, { borderColor: form.grade === g ? theme.colors.accentGoldDark : '#D1D5DB' }]}>
                  {form.grade === g ? <View style={styles.radioInner} /> : null}
                </View>
                <Text style={styles.radioLabel}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View>
            <Text style={styles.label}>Packaging</Text>
            <View style={styles.packagingGrid}>
              {PACKAGING_OPTIONS.map(p => (
                <TouchableOpacity
                  key={p}
                  onPress={() => upd('packaging', p)}
                  style={[styles.packagingChip, form.packaging === p ? styles.packagingChipActive : null]}
                >
                  <Text style={[styles.packagingText, form.packaging === p ? styles.packagingTextActive : null]}>{p}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {form.commodity ? (
            <View style={styles.priceBox}>
              <Text style={styles.priceLabel}>AI Market Price — {form.commodity.commodity}</Text>
              <Text style={styles.priceValue}>{aiPrice(form.commodity.fullName)}</Text>
            </View>
          ) : null}
        </View>

        <GoldBtn onPress={createLot} disabled={!form.quantity}>
          Create Lot & Tokenize {'→'}
        </GoldBtn>
        {!form.quantity ? <GhostBtn onPress={() => navigation.navigate('LotTokenize')}>Skip — Enter Later {'→'}</GhostBtn> : null}
        <GhostBtn onPress={() => navigation.navigate('AIQuality')}>{'← Back to Quality Check'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], gap: theme.spacing[4], ...theme.shadows.sm },
  row2: { flexDirection: 'row', gap: theme.spacing[3] },
  col: { flex: 1 },
  label: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: theme.spacing[2] },
  input: { borderWidth: 1, borderColor: theme.flowColors.grayLight, borderRadius: theme.radius.lg, paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2] + 2, fontSize: theme.typography.sizes.sm, minHeight: 44, color: theme.flowColors.grayDark },
  radioRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], padding: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 2, borderColor: '#E5E7EB', marginBottom: theme.spacing[2], minHeight: 44 },
  radioOuter: { width: 16, height: 16, borderRadius: theme.radius.full, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 8, height: 8, borderRadius: theme.radius.full, backgroundColor: theme.colors.accentGoldDark },
  radioLabel: { fontSize: theme.typography.sizes.sm, color: theme.flowColors.grayDark },
  packagingGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  packagingChip: { width: '47%', paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2] + 2, borderRadius: theme.radius.lg, borderWidth: 2, borderColor: '#E5E7EB', minHeight: 40, justifyContent: 'center' },
  packagingChipActive: { borderColor: theme.colors.accentGold, backgroundColor: `${theme.colors.accentGold}08` },
  packagingText: { fontSize: theme.typography.sizes.xs, color: theme.flowColors.grayDark },
  packagingTextActive: { color: theme.flowColors.grayDark },
  priceBox: { padding: theme.spacing[3], borderRadius: theme.radius.lg, backgroundColor: `${theme.colors.bluePrimary}08` },
  priceLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  priceValue: { fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess, marginTop: 2 },
});
