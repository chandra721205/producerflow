import React from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import { SOIL_TYPES, WATER_SOURCES } from '../data/producerFlowData';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/**
 * S6 — Farm & Land Details. Direct port of source's `S6` (lines 566-634).
 *
 * Fields: Area (Acres, required, gates Next), Survey/Khasra No. (bound to
 * form.surveyNo), Soil Type (chip-select, form.soil), Water Source
 * (chip-select, form.water), Village/Location, Upload Land Records.
 *
 * Preserved deliberately as source has it (not "fixed"): the Village input
 * is uncontrolled in source (no value/onChange binding to any state) and
 * the Upload button is decorative with no file-picker logic — both
 * reproduced exactly, not wired to new state, per the strict fidelity
 * requirement for this phase.
 */
export function FarmDetailsScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd } = useFlow();

  return (
    <Wrap>
      <Hdr
        title="Farm & Land Details"
        n={6}
        onBack={() => navigation.navigate('CropSelection')}
        sub={form.commodity?.commodity}
        onDraft={() => {}}
      />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox
          icon={'\u{1F4CD}'}
          text="Register your land for blockchain provenance tracking and AI yield predictions."
          accent={theme.colors.bluePrimary}
        />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Land Registration</Text>

          <View style={styles.row2}>
            <View style={styles.col}>
              <Text style={styles.label}>Area (Acres)</Text>
              <TextInput
                value={form.acres}
                onChangeText={t => upd('acres', t)}
                placeholder="e.g. 5.5"
                keyboardType="numeric"
                style={styles.input}
                placeholderTextColor="#9CA3AF"
              />
            </View>
            <View style={styles.col}>
              <Text style={styles.label}>Survey / Khasra No.</Text>
              <TextInput
                value={form.surveyNo}
                onChangeText={t => upd('surveyNo', t)}
                placeholder="123/4A"
                style={styles.input}
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>

          <View>
            <Text style={styles.label}>Soil Type</Text>
            <View style={styles.chipWrap}>
              {SOIL_TYPES.map(s => (
                <TouchableOpacity
                  key={s}
                  onPress={() => upd('soil', s)}
                  style={[styles.chip, form.soil === s ? styles.chipActive : null]}
                >
                  <Text style={[styles.chipText, form.soil === s ? styles.chipTextActive : null]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View>
            <Text style={styles.label}>Water Source</Text>
            <View style={styles.chipWrap}>
              {WATER_SOURCES.map(w => (
                <TouchableOpacity
                  key={w}
                  onPress={() => upd('water', w)}
                  style={[styles.chip, form.water === w ? styles.chipActive : null]}
                >
                  <Text style={[styles.chipText, form.water === w ? styles.chipTextActive : null]}>{w}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View>
            <Text style={styles.label}>Village / Location</Text>
            <View style={styles.villageRow}>
              {/* Uncontrolled, matching source exactly (source has no value/onChange here) */}
              <TextInput placeholder="Village name" style={[styles.input, styles.villageInput]} placeholderTextColor="#9CA3AF" />
              <TouchableOpacity style={styles.mapBtn} activeOpacity={0.8}>
                <Text style={styles.mapGlyph}>{'\u{1F4CD}'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View>
            <Text style={styles.label}>Upload Land Records (Khatauni)</Text>
            <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.8}>
              <Text style={styles.uploadGlyph}>{'\u{1F4E4}'}</Text>
              <Text style={styles.uploadText}>Upload PDF / Photo</Text>
            </TouchableOpacity>
          </View>
        </View>

        <GoldBtn onPress={() => navigation.navigate('CropCalendar')} disabled={!form.acres}>
          Next: Crop Calendar {'→'}
        </GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('CropSelection')}>{'← Back to Crop Selection'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], gap: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  row2: { flexDirection: 'row', gap: theme.spacing[3] },
  col: { flex: 1 },
  label: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: theme.spacing[1] },
  input: {
    borderWidth: 1,
    borderColor: theme.flowColors.grayLight,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2] + 2,
    fontSize: theme.typography.sizes.sm,
    minHeight: 44,
    color: theme.flowColors.grayDark,
  },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  chip: { paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2], borderRadius: theme.radius.full, backgroundColor: '#F3F4F6', minHeight: 32, justifyContent: 'center' },
  chipActive: { backgroundColor: theme.colors.accentGold },
  chipText: { fontSize: theme.typography.sizes.xs, color: theme.flowColors.grayMid },
  chipTextActive: { color: theme.colors.bluePrimary },
  villageRow: { flexDirection: 'row', gap: theme.spacing[2] },
  villageInput: { flex: 1 },
  mapBtn: { width: 44, height: 44, borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.flowColors.grayLight, alignItems: 'center', justifyContent: 'center' },
  mapGlyph: { fontSize: 16 },
  uploadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[2],
    paddingVertical: theme.spacing[3],
    borderRadius: theme.radius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#D1D5DB',
    minHeight: 44,
  },
  uploadGlyph: { fontSize: 16 },
  uploadText: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
});
