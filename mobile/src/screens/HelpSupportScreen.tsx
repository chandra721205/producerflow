import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { Wrap, Hdr, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface SupportTile {
  icon: string;
  l: string;
  sub: string;
  color: string;
}

interface Faq {
  q: string;
  a: string;
}

// Source S34, line 2456 — all 4 tiles are no-ops (`onClick={() => {}}`) in source.
const SUPPORT_TILES: SupportTile[] = [
  { icon: '\u{1F4DE}', l: 'Call Support', sub: '1800-TRADIE', color: theme.colors.statusSuccess },
  { icon: '\u{1F4AC}', l: 'Live Chat', sub: 'Avg. 2 min reply', color: theme.colors.bluePrimary },
  { icon: '\u{1F4E7}', l: 'Email Us', sub: 'help@tradie.in', color: theme.flowColors.purple },
  { icon: '\u{1F3A5}', l: 'Video Tutorials', sub: '20+ videos', color: theme.colors.accentGoldDark },
];

// Source S34, lines 2445-2449 — screen-local.
const FAQS: Faq[] = [
  { q: 'How do I tokenize my crop lot?', a: 'Go to Lot Creation (Screen 16) after completing harvest listing. Tap "Mint NFT Token" — your lot gets a unique blockchain ID within 30 seconds.' },
  { q: 'What is TRADIE Escrow?', a: 'TRADIE Escrow holds buyer payment until you confirm delivery and the buyer accepts. Payment is released automatically after QR scan confirmation.' },
  { q: 'How are Tradie Tokens earned?', a: 'Earn tokens at every step: login (+5), crop selection (+5), activity logs (+3), quality check (+10), sale confirmation (+20), payment receipt (+15).' },
  { q: 'Can I switch selling methods?', a: 'Yes. On the Sell Method screen you can choose from 6 options: Farm Gate, Commission Agent, Warehouse, Auction, Registered Buyer, or Direct Negotiation.' },
  { q: 'How do I apply for a Crop Loan?', a: 'Navigate to Financial Services (Screen 11). Select "Crop Loan" or "KCC" and tap Apply — your KYC and land records auto-fill. Approval in 2 minutes.' },
];

/**
 * S34 — Help & Support. Direct port of source's `S34` (lines 2441-2495).
 * The 4 support tiles and "Submit Report" button are no-ops in source
 * (`onClick={() => {}}`), preserved as inert rather than wired up.
 */
export function HelpSupportScreen() {
  const navigation = useNavigation<Nav>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [issueText, setIssueText] = useState('');

  return (
    <Wrap>
      <Hdr title="Help & Support" n={34} onBack={() => navigation.navigate('Profile')} sub="24/7 assistance for producers" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.tilesGrid}>
          {SUPPORT_TILES.map(s => (
            <TouchableOpacity key={s.l} style={styles.tile} activeOpacity={0.85}>
              <Text style={styles.tileIcon}>{s.icon}</Text>
              <Text style={styles.tileLabel}>{s.l}</Text>
              <Text style={[styles.tileSub, { color: s.color }]}>{s.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.faqCard}>
          <View style={styles.faqHead}>
            <Text style={styles.faqHeadText}>Frequently Asked Questions</Text>
          </View>
          {FAQS.map((f, i) => (
            <View key={i} style={styles.faqItem}>
              <TouchableOpacity style={styles.faqQRow} onPress={() => setOpenFaq(openFaq === i ? null : i)} activeOpacity={0.85}>
                <Text style={styles.faqQ}>{f.q}</Text>
                <Text style={[styles.faqChevron, openFaq === i ? styles.faqChevronOpen : null]}>{'⌄'}</Text>
              </TouchableOpacity>
              {openFaq === i ? <Text style={styles.faqA}>{f.a}</Text> : null}
            </View>
          ))}
        </View>

        <View style={styles.reportCard}>
          <Text style={styles.reportTitle}>Report an Issue</Text>
          <TextInput
            value={issueText}
            onChangeText={setIssueText}
            placeholder="Describe the issue you're facing..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={3}
            style={styles.reportInput}
          />
          <GoldBtn onPress={() => {}}>Submit Report</GoldBtn>
        </View>

        <GhostBtn onPress={() => navigation.navigate('Profile')}>{'← Back to Profile'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  tilesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3] },
  tile: { width: '47%', minHeight: 88, backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], gap: theme.spacing[2], ...theme.shadows.sm },
  tileIcon: { fontSize: 28 },
  tileLabel: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: '#1F2937' },
  tileSub: { fontSize: theme.typography.sizes.xs },
  faqCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, overflow: 'hidden', ...theme.shadows.sm },
  faqHead: { paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  faqHeadText: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  faqItem: { borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  faqQRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], minHeight: 52 },
  faqQ: { flex: 1, fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: '#374151', paddingRight: theme.spacing[2] },
  faqChevron: { fontSize: 16, color: '#D1D5DB' },
  faqChevronOpen: { color: theme.colors.bluePrimary },
  faqA: { fontSize: theme.typography.sizes.xs, color: '#6B7280', paddingHorizontal: theme.spacing[4], paddingBottom: theme.spacing[4], lineHeight: theme.typography.sizes.xs * theme.typography.lineHeights.relaxed },
  reportCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], gap: theme.spacing[3], ...theme.shadows.sm },
  reportTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  reportInput: { minHeight: 72, borderWidth: 1, borderColor: theme.flowColors.grayLight, borderRadius: theme.radius.lg, paddingHorizontal: theme.spacing[3], paddingVertical: theme.spacing[2] + 2, fontSize: theme.typography.sizes.sm, color: theme.flowColors.grayDark, textAlignVertical: 'top' },
});
