import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

type DocStatus = 'uploaded' | 'pending' | 'missing';

interface DocItem {
  name: string;
  status: DocStatus;
  icon: string;
}

// Source S17, lines 1397-1404 — all hardcoded, not tied to any real upload state.
const DOCUMENTS: DocItem[] = [
  { name: 'Khatauni / Land Record', status: 'uploaded', icon: '\u{1F4C4}' },
  { name: 'Aadhaar Card', status: 'uploaded', icon: '\u{1FAAA}' },
  { name: 'Bank Passbook', status: 'uploaded', icon: '\u{1F3E6}' },
  { name: 'Quality Certificate (NABL)', status: 'pending', icon: '\u{1F52C}' },
  { name: 'FSSAI Certificate', status: 'missing', icon: '\u{1F6E1}\u{FE0F}' },
  { name: 'Warehouse Receipt', status: 'missing', icon: '\u{1F3ED}' },
];

const STATUS_META: Record<DocStatus, { label: string; color: string }> = {
  uploaded: { label: '✓ Uploaded', color: '#27AE60' },
  pending: { label: '⏳ Under review', color: '#F39C12' },
  missing: { label: '⚠ Missing', color: '#E74C3C' },
};

/**
 * S17 — QR Code & Documents. Direct port of source's `S17`
 * (lines 1395-1464). No `onDraft` on this Hdr call, matching source.
 * QR block is a visual mock (source has no real QR-generation library
 * either — not a fidelity gap introduced here). Document statuses are
 * fully hardcoded, not tied to any real upload mechanism, matching source.
 */
export function QRDocsScreen() {
  const navigation = useNavigation<Nav>();
  const { form } = useFlow();
  const [activeTab, setActiveTab] = useState<'qr' | 'docs'>('qr');

  return (
    <Wrap>
      <Hdr title="QR Code & Documents" n={17} onBack={() => navigation.navigate('LotTokenize')} sub="Provenance tracking & records" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.tabBar}>
          <TouchableOpacity style={[styles.tabBtn, activeTab === 'qr' ? styles.tabBtnActive : null]} onPress={() => setActiveTab('qr')}>
            <Text style={[styles.tabText, activeTab === 'qr' ? styles.tabTextActive : null]}>{'\u{1F4F1}'} QR Codes</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tabBtn, activeTab === 'docs' ? styles.tabBtnActive : null]} onPress={() => setActiveTab('docs')}>
            <Text style={[styles.tabText, activeTab === 'docs' ? styles.tabTextActive : null]}>{'\u{1F4C1}'} Documents</Text>
          </TouchableOpacity>
        </View>

        {activeTab === 'qr' ? (
          <View>
            <View style={styles.qrCard}>
              <Text style={styles.qrCardTitle}>Lot QR Code</Text>
              <View style={styles.qrMock}>
                <Text style={styles.qrMockGlyph}>{'\u{1F531}'}</Text>
              </View>
              <Text style={styles.lotId}>{form.lot || 'L491823'}</Text>
              <Text style={styles.qrSub}>Scan to verify provenance & ownership</Text>
              <View style={styles.qrActions}>
                <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.8}>
                  <Text style={[styles.outlineBtnText, { color: theme.colors.bluePrimary }]}>{'\u{1F4E5}'} Download</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.8}>
                  <Text style={[styles.outlineBtnText, { color: theme.colors.accentGoldDark }]}>{'\u{1F4E4}'} Share</Text>
                </TouchableOpacity>
              </View>
            </View>
            <InfoBox
              icon={'\u{1F517}'}
              text="This QR encodes your complete lot provenance: farm → crop → quality → chain-of-custody."
              accent={theme.flowColors.purple}
            />
          </View>
        ) : (
          <View style={styles.docsList}>
            {DOCUMENTS.map((d, i) => {
              const meta = STATUS_META[d.status];
              return (
                <View key={i} style={styles.docRow}>
                  <Text style={styles.docIcon}>{d.icon}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.docName}>{d.name}</Text>
                    <Text style={[styles.docStatus, { color: meta.color }]}>{meta.label}</Text>
                  </View>
                  {d.status !== 'uploaded' ? (
                    <TouchableOpacity style={styles.uploadBtn} activeOpacity={0.8}>
                      <Text style={styles.uploadBtnText}>Upload</Text>
                    </TouchableOpacity>
                  ) : null}
                </View>
              );
            })}
          </View>
        )}

        <GoldBtn onPress={() => navigation.navigate('Sampling')}>Proceed to Quality Sampling {'→'}</GoldBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  tabBar: { flexDirection: 'row', gap: theme.spacing[2], backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[1] + 2, ...theme.shadows.sm },
  tabBtn: { flex: 1, paddingVertical: theme.spacing[2], borderRadius: theme.radius.lg, alignItems: 'center', minHeight: 36, justifyContent: 'center' },
  tabBtnActive: { backgroundColor: theme.colors.accentGold },
  tabText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: '#9CA3AF' },
  tabTextActive: { color: theme.colors.bluePrimary },
  qrCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[6], alignItems: 'center', marginBottom: theme.spacing[4], ...theme.shadows.sm },
  qrCardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[2] },
  qrMock: { width: 144, height: 144, borderRadius: theme.radius.xl, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center', marginBottom: theme.spacing[3] },
  qrMockGlyph: { fontSize: 90, color: '#FFFFFF' },
  lotId: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.flowColors.purple },
  qrSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: 4, marginBottom: theme.spacing[4] },
  qrActions: { flexDirection: 'row', gap: theme.spacing[3], width: '100%' },
  outlineBtn: { flex: 1, paddingVertical: theme.spacing[2] + 2, borderRadius: theme.radius.lg, borderWidth: 2, alignItems: 'center', minHeight: 40, justifyContent: 'center' },
  outlineBtnText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold },
  docsList: { gap: theme.spacing[3] },
  docRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  docIcon: { fontSize: 22 },
  docName: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  docStatus: { fontSize: theme.typography.sizes.xs, marginTop: 2 },
  uploadBtn: { paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[1] + 2, borderRadius: theme.radius.md, backgroundColor: `${theme.colors.accentGold}20` },
  uploadBtnText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.accentGoldDark },
});
