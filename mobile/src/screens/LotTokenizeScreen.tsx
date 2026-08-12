import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn, Chip } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/**
 * S16 — Lot Creation & Tokenize. Direct port of source's `S16`
 * (lines 1316-1392). No `onDraft` on this Hdr call, matching source.
 * `nft` hash generation uses `Math.random()` (source line 1320) — a
 * non-cryptographic mock, reproduced as-is, not "improved".
 */
export function LotTokenizeScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks } = useFlow();
  const [minting, setMinting] = useState(false);
  const [minted, setMinted] = useState<boolean>(!!form.lot);

  const lotId = form.lot || `L${Date.now().toString().slice(-6)}`;
  const nftHash = form.nft || `0x${Math.random().toString(16).slice(2, 18).toUpperCase()}`;

  const mint = () => {
    setMinting(true);
    setTimeout(() => {
      setMinting(false);
      setMinted(true);
      upd('lot', lotId);
      upd('nft', nftHash);
      addToks(REWARDS.tokenize, 'Lot Tokenized', 'Screen 16');
    }, 3000);
  };

  const summaryRows: [string, string][] = [
    ['Commodity', form.commodity?.commodity || 'Wheat'],
    ['Variety', form.commodity?.variety || 'HD2967'],
    ['Quantity', `${form.quantity || '120'} Qtl`],
    ['Grade', form.grade || 'A (Premium)'],
    ['AI Quality Score', `${form.qualityScore || 87}/100`],
    ['Activities Logged', `${(form.activities as unknown[])?.length || 0} entries`],
    ['Inputs Recorded', `${(form.inputs as unknown[])?.length || 0} entries`],
  ];

  return (
    <Wrap>
      <Hdr title="Lot Creation & Tokenize" n={16} onBack={() => navigation.navigate('HarvestListing')} sub="NFT-backed crop provenance" />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F517}'} text="Your crop lot becomes a tamper-proof NFT on blockchain — enabling transparent trade." accent={theme.flowColors.purple} />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Lot Summary</Text>
          {summaryRows.map(([l, v]) => (
            <View key={l} style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>{l}</Text>
              <Text style={styles.summaryValue}>{v}</Text>
            </View>
          ))}
        </View>

        {!minted ? (
          <View style={styles.mintCard}>
            {minting ? (
              <>
                <View style={styles.mintingCircle}>
                  <Text style={styles.mintingGlyph}>{'\u{1F512}'}</Text>
                </View>
                <Text style={styles.mintingText}>Minting NFT on Blockchain...</Text>
              </>
            ) : (
              <>
                <Text style={styles.qrIdleGlyph}>{'\u{1F531}'}</Text>
                <Text style={styles.mintTitle}>Mint NFT Token</Text>
                <Text style={styles.mintSub}>Blockchain-backed, tamper-proof lot record</Text>
                <GoldBtn onPress={mint}>
                  {'\u{1F512}'} Mint NFT Token
                </GoldBtn>
                <Chip amount={REWARDS.tokenize} />
              </>
            )}
          </View>
        ) : (
          <View style={styles.mintedCard}>
            <Text style={styles.mintedCheck}>{'✅'}</Text>
            <Text style={styles.mintedTitle}>NFT Token Minted! {'\u{1F389}'}</Text>
            <View style={styles.hashBox}>
              <Text style={styles.hashLabel}>Lot ID</Text>
              <Text style={styles.hashValue}>{lotId}</Text>
            </View>
            <View style={styles.hashBox}>
              <Text style={styles.hashLabel}>NFT Hash</Text>
              <Text style={styles.hashValue} numberOfLines={1}>
                {nftHash}
              </Text>
            </View>
            <View style={styles.qrMock}>
              <Text style={styles.qrMockGlyph}>{'\u{1F531}'}</Text>
            </View>
          </View>
        )}

        {minted ? (
          <GoldBtn onPress={() => navigation.navigate('QRDocs')}>Manage QR & Documents {'→'}</GoldBtn>
        ) : (
          <GhostBtn onPress={() => navigation.navigate('QRDocs')}>Skip Minting — Continue {'→'}</GhostBtn>
        )}
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  cardTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  summaryLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  summaryValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  mintCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[6], alignItems: 'center', gap: theme.spacing[2], ...theme.shadows.sm },
  mintingCircle: { width: 80, height: 80, borderRadius: theme.radius.full, backgroundColor: theme.flowColors.purple, alignItems: 'center', justifyContent: 'center', marginBottom: theme.spacing[2] },
  mintingGlyph: { fontSize: 32, color: '#FFFFFF' },
  mintingText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  qrIdleGlyph: { fontSize: 44, color: '#C4B5FD', marginBottom: theme.spacing[2] },
  mintTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  mintSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginBottom: theme.spacing[3] },
  mintedCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[5], alignItems: 'center', gap: theme.spacing[2], ...theme.shadows.sm },
  mintedCheck: { fontSize: 36, marginBottom: theme.spacing[1] },
  mintedTitle: { fontFamily: theme.typography.fonts.heading, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[2] },
  hashBox: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', padding: theme.spacing[2], borderRadius: theme.radius.md, backgroundColor: `${theme.flowColors.purple}15` },
  hashLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  hashValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.flowColors.purple, flexShrink: 1, marginLeft: theme.spacing[2] },
  qrMock: { width: 80, height: 80, borderRadius: theme.radius.lg, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center', marginTop: theme.spacing[2] },
  qrMockGlyph: { fontSize: 44, color: '#FFFFFF' },
});
