import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, GoldBtn, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface Bid {
  buyer: string;
  rating: string;
  offer: string;
  qty: number;
  verified: boolean;
  loc: string;
}

// Source S22, lines 1691-1695 — screen-local.
const BIDS: Bid[] = [
  { buyer: 'Agri Foods Pvt Ltd', rating: '4.8★', offer: '₹2,150/qtl', qty: 80, verified: true, loc: 'Ludhiana' },
  { buyer: 'GreenCrop Traders', rating: '4.5★', offer: '₹2,100/qtl', qty: 120, verified: true, loc: 'Amritsar' },
  { buyer: 'FoodPro Exports', rating: '4.7★', offer: '₹2,180/qtl', qty: 50, verified: false, loc: 'Delhi' },
];

/**
 * S22 — Marketplace & Auction. Direct port of source's `S22` (lines
 * 1688-1749). Every path off this screen (Accept+Confirm, Negotiate per
 * bid, "Open Negotiation Chat") leads to Negotiation — source never routes
 * straight to Sale Confirmation from here, even after Accept. Preserved
 * exactly, not simplified.
 */
export function MarketplaceScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd } = useFlow();
  const [activeBid, setActiveBid] = useState<number | null>(null);

  const acceptBid = (i: number) => {
    setActiveBid(i);
    const bid = BIDS[i];
    const rate = parseInt(bid.offer.replace(/[^0-9]/g, ''), 10);
    const qty = parseInt(form.quantity || '120', 10);
    upd('buyer', bid.buyer);
    upd('saleAmount', rate * qty);
  };

  return (
    <Wrap>
      <Hdr title="Marketplace & Auction" n={22} onBack={() => navigation.navigate('SellMethod')} sub="Live buyer bids for your lot" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.lotCard}>
          <View style={styles.lotIconWrap}>
            <Text style={styles.lotIcon}>{'\u{1F4E6}'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.lotId}>{form.lot || 'L491823'}</Text>
            <Text style={styles.lotMeta}>
              {form.commodity?.commodity || 'Wheat'} · {form.quantity || '120'} Qtl · Grade {(form.grade || 'A').charAt(0)}
            </Text>
          </View>
          <View style={styles.liveDot} />
        </View>

        <View style={styles.sectionHeadRow}>
          <Text style={styles.sectionTitle}>Live Buyer Bids</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{BIDS.length} active</Text>
          </View>
        </View>

        {BIDS.map((bid, i) => (
          <View key={bid.buyer} style={[styles.bidCard, { borderColor: activeBid === i ? theme.colors.accentGold : 'transparent' }]}>
            <View style={styles.bidHead}>
              <View>
                <View style={styles.bidNameRow}>
                  <Text style={styles.bidBuyer}>{bid.buyer}</Text>
                  {bid.verified ? <Text style={styles.verifiedGlyph}>{'✓'}</Text> : null}
                </View>
                <Text style={styles.bidMeta}>{bid.rating} · {bid.loc}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.bidOffer}>{bid.offer}</Text>
                <Text style={styles.bidMeta}>{bid.qty} Qtl needed</Text>
              </View>
            </View>
            <View style={styles.bidActionsRow}>
              <TouchableOpacity style={styles.acceptBtn} onPress={() => acceptBid(i)} activeOpacity={0.85}>
                <Text style={styles.acceptText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.negotiateBtn} onPress={() => navigation.navigate('Negotiation')} activeOpacity={0.85}>
                <Text style={styles.negotiateText}>Negotiate</Text>
              </TouchableOpacity>
              {/* No onPress in source (decorative chat icon) — preserved as inert. */}
              <View style={styles.chatBtn}>
                <Text style={styles.chatGlyph}>{'\u{1F4AC}'}</Text>
              </View>
            </View>
          </View>
        ))}

        {activeBid !== null ? (
          <GoldBtn onPress={() => navigation.navigate('Negotiation')}>
            Confirm Sale with {BIDS[activeBid].buyer} {'→'}
          </GoldBtn>
        ) : null}
        <GhostBtn onPress={() => navigation.navigate('Negotiation')}>Open Negotiation Chat</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[3] },
  lotCard: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[4], backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  lotIconWrap: { width: 48, height: 48, borderRadius: theme.radius.lg, backgroundColor: `${theme.colors.bluePrimary}15`, alignItems: 'center', justifyContent: 'center' },
  lotIcon: { fontSize: 22 },
  lotId: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  lotMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  liveDot: { width: 10, height: 10, borderRadius: theme.radius.full, backgroundColor: theme.colors.statusSuccess },
  sectionHeadRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  sectionTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  countBadge: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.statusSuccess}20` },
  countText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
  bidCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], borderWidth: 2, ...theme.shadows.sm },
  bidHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: theme.spacing[2] },
  bidNameRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] + 2 },
  bidBuyer: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  verifiedGlyph: { fontSize: 12, fontWeight: '700', color: theme.colors.bluePrimary },
  bidMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  bidOffer: { fontSize: theme.typography.sizes.base, fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess },
  bidActionsRow: { flexDirection: 'row', gap: theme.spacing[2] },
  acceptBtn: { flex: 1, paddingVertical: theme.spacing[2] + 2, borderRadius: theme.radius.lg, backgroundColor: theme.gradients.gold.colors[0], alignItems: 'center', justifyContent: 'center', minHeight: 40 },
  acceptText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  negotiateBtn: { flex: 1, paddingVertical: theme.spacing[2] + 2, borderRadius: theme.radius.lg, backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: theme.flowColors.grayLight, alignItems: 'center', justifyContent: 'center', minHeight: 40 },
  negotiateText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  chatBtn: { paddingHorizontal: theme.spacing[3], borderRadius: theme.radius.lg, backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: theme.flowColors.grayLight, alignItems: 'center', justifyContent: 'center', minHeight: 40 },
  chatGlyph: { fontSize: 14 },
});
