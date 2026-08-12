import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface TransportOption {
  provider: string;
  vehicle: string;
  price: string;
  eta: string;
  rating: string;
}

// Source S26, lines 1937-1939 — screen-local.
const OPTIONS: TransportOption[] = [
  { provider: 'RapidAgri Logistics', vehicle: '10T Truck', price: '₹8,500', eta: 'Tomorrow 8 AM', rating: '4.7★' },
  { provider: 'FreshLink Transport', vehicle: '5T Mini Truck', price: '₹5,200', eta: 'Today 6 PM', rating: '4.5★' },
  { provider: 'ColdChain Pro', vehicle: 'Refrigerated 8T', price: '₹14,000', eta: 'Tomorrow 10 AM', rating: '4.8★' },
];

/**
 * S26 — Logistics & Transport. Direct port of source's `S26`
 * (lines 1932-1993).
 *
 * Source has TWO call sites that can trigger the same `R.logistics` reward
 * for a single booking: the delayed auto-navigate after "Book Transport"
 * (`setTimeout(() => go(..., {amt: R.logistics, ...}), 900)`) AND the
 * "Track Delivery" button shown immediately once `booked` flips true —
 * during that 900ms window a user could tap "Track Delivery" before the
 * auto-navigate fires, double-awarding in source itself. `awardOnce()`
 * below (guarded by `screenToksRef`, same mechanism as the Phase 3D S13/S14
 * hardening) collapses both call sites to a single award regardless of
 * which one fires or how many times either is pressed, without changing
 * timing, labels, or navigation.
 */
export function TransportScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks, screenToksRef } = useFlow();
  const [sel, setSel] = useState<number | null>(null);
  const [booked, setBooked] = useState(false);

  const awardOnce = () => {
    if (!screenToksRef.current.has(26)) {
      screenToksRef.current.add(26);
      addToks(REWARDS.logistics, 'Transport Booked', 'Screen 26');
    }
  };

  const bookTransport = () => {
    setBooked(true);
    upd('transport', sel !== null ? OPTIONS[sel] : null);
    setTimeout(() => {
      awardOnce();
      navigation.navigate('DeliveryTracking');
    }, 900);
  };

  const trackDelivery = () => {
    awardOnce();
    navigation.navigate('DeliveryTracking');
  };

  return (
    <Wrap>
      <Hdr title="Logistics & Transport" n={26} onBack={() => navigation.navigate('CommissionAgent')} sub="Farm to buyer logistics" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'\u{1F69B}'} text="TRADIE-verified transporters. GPS-tracked, insured, digital e-waybill included." accent={theme.colors.statusSuccess} />

        <View style={styles.routeCard}>
          <View style={styles.routeDots}>
            <View style={[styles.dot, { backgroundColor: theme.colors.statusSuccess }]} />
            <View style={styles.routeLine} />
            <View style={[styles.dot, { backgroundColor: theme.colors.bluePrimary }]} />
          </View>
          <View style={styles.routeLabels}>
            <View>
              <Text style={styles.routeTitle}>From: Your Farm</Text>
              <Text style={styles.routeSub}>Village Alipur, Punjab</Text>
            </View>
            <View>
              <Text style={styles.routeTitle}>To: {form.buyer || 'GreenCrop Traders'}</Text>
              <Text style={styles.routeSub}>Amritsar</Text>
            </View>
          </View>
        </View>

        <View style={{ gap: theme.spacing[3] }}>
          {OPTIONS.map((opt, i) => (
            <TouchableOpacity
              key={opt.provider}
              onPress={() => setSel(i)}
              style={[styles.card, { borderColor: sel === i ? theme.colors.accentGold : 'transparent' }]}
              activeOpacity={0.85}
            >
              <View style={styles.cardHead}>
                <View>
                  <Text style={styles.provider}>{opt.provider}</Text>
                  <Text style={styles.meta}>{opt.rating} · {opt.vehicle}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.price}>{opt.price}</Text>
                  <Text style={styles.meta}>{opt.eta}</Text>
                </View>
              </View>
              <View style={styles.tagsRow}>
                {['\u{1F4CD} GPS', '\u{1F6E1}\u{FE0F} Insured', '\u{1F4C4} e-Waybill'].map(t => (
                  <View key={t} style={styles.tag}>
                    <Text style={styles.tagText}>{t}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {!booked ? (
          <>
            <GoldBtn onPress={bookTransport} disabled={sel === null}>
              {'\u{1F69A}'} Book Transport
            </GoldBtn>
            {sel === null ? <GhostBtn onPress={() => navigation.navigate('DeliveryTracking')}>Skip — Arrange Separately {'→'}</GhostBtn> : null}
          </>
        ) : (
          <View style={{ gap: theme.spacing[3] }}>
            <View style={styles.successRow}>
              <Text style={styles.successGlyph}>{'✅'}</Text>
              <Text style={styles.successText}>Transport booked! Tracking active.</Text>
            </View>
            <GoldBtn onPress={trackDelivery}>
              {'\u{1F69A}'} Track Delivery {'→'}
            </GoldBtn>
          </View>
        )}
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  routeCard: { flexDirection: 'row', gap: theme.spacing[3], backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  routeDots: { alignItems: 'center' },
  dot: { width: 12, height: 12, borderRadius: theme.radius.full },
  routeLine: { width: 2, height: 32, backgroundColor: '#E5E7EB', marginVertical: theme.spacing[1] },
  routeLabels: { flex: 1, justifyContent: 'space-between', gap: theme.spacing[5] },
  routeTitle: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: '#374151' },
  routeSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], borderWidth: 2, minHeight: 80, ...theme.shadows.sm },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: theme.spacing[1] },
  provider: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  meta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  price: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.extrabold, color: theme.colors.bluePrimary },
  tagsRow: { flexDirection: 'row', gap: theme.spacing[2] },
  tag: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.statusSuccess}12` },
  tagText: { fontSize: theme.typography.sizes.xs, color: theme.colors.statusSuccess },
  successRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], padding: theme.spacing[4], borderRadius: theme.radius.lg, backgroundColor: `${theme.colors.statusSuccess}15` },
  successGlyph: { fontSize: 18 },
  successText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
});
