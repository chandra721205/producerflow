import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, GoldBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface ChatMessage {
  from: 'buyer' | 'you';
  text: string;
  time: string;
}

/**
 * S23 — Negotiation. Direct port of source's `S23` (lines 1751-1816).
 *
 * Preserved deliberately (not "fixed"): `accept()` hardcodes the buyer name
 * ('GreenCrop Traders') and rate (₹2,150/qtl) regardless of what was
 * actually said in the chat or counter-offered — source line 1765 does the
 * same, ignoring the negotiation transcript entirely.
 */
export function NegotiationScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd } = useFlow();

  const [msgs, setMsgs] = useState<ChatMessage[]>([
    { from: 'buyer', text: `Hi! I can offer ₹2,100/qtl for your ${form.commodity?.commodity || 'Wheat'} lot.`, time: '10:01 AM' },
    { from: 'you', text: 'Grade A, AI score 87/100. Minimum ₹2,200/qtl.', time: '10:03 AM' },
    { from: 'buyer', text: 'I can go up to ₹2,150/qtl. Final offer.', time: '10:05 AM' },
  ]);
  const [msg, setMsg] = useState('');
  const [counter, setCounter] = useState('');

  const send = () => {
    if (!msg.trim()) return;
    setMsgs(p => [...p, { from: 'you', text: msg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setMsg('');
  };

  const sendCounter = () => {
    if (!counter) return;
    setMsgs(p => [
      ...p,
      { from: 'you', text: `Counter: ₹${counter}/qtl for ${form.quantity || '120'} qtl`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
    setCounter('');
  };

  const accept = () => {
    upd('buyer', 'GreenCrop Traders');
    upd('saleAmount', 2150 * parseInt(form.quantity || '120', 10));
    navigation.navigate('SaleConfirm');
  };

  return (
    <Wrap>
      <Hdr title="Negotiation" n={23} onBack={() => navigation.navigate('Marketplace')} sub="Counter-offer & live chat" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.chatCard}>
          <View style={styles.chatHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>GC</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.chatBuyer}>GreenCrop Traders</Text>
              <Text style={styles.chatMeta}>4.5★ · Verified Buyer</Text>
            </View>
            <View style={styles.onlineBadge}>
              <Text style={styles.onlineText}>Online</Text>
            </View>
          </View>

          <View style={styles.messages}>
            {msgs.map((m, i) => (
              <View key={i} style={[styles.bubbleRow, m.from === 'you' ? styles.bubbleRowYou : styles.bubbleRowBuyer]}>
                <View style={[styles.bubble, m.from === 'you' ? styles.bubbleYou : styles.bubbleBuyer]}>
                  <Text style={[styles.bubbleText, m.from === 'you' ? styles.bubbleTextYou : styles.bubbleTextBuyer]}>{m.text}</Text>
                  <Text style={styles.bubbleTime}>{m.time}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.inputRow}>
            <TextInput
              value={msg}
              onChangeText={setMsg}
              onSubmitEditing={send}
              placeholder="Type message..."
              style={styles.textInput}
              placeholderTextColor="#9CA3AF"
            />
            <TouchableOpacity style={styles.sendBtn} onPress={send} activeOpacity={0.85}>
              <Text style={styles.sendGlyph}>{'\u{27A4}'}</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.counterCard}>
          <Text style={styles.counterTitle}>Counter Offer</Text>
          <View style={styles.counterRow}>
            <TextInput
              value={counter}
              onChangeText={setCounter}
              keyboardType="numeric"
              placeholder="Your price (₹/qtl)"
              style={styles.counterInput}
              placeholderTextColor="#9CA3AF"
            />
            <TouchableOpacity
              onPress={sendCounter}
              disabled={!counter}
              style={[styles.counterSendBtn, { backgroundColor: counter ? theme.gradients.gold.colors[0] : '#E5E7EB' }]}
              activeOpacity={0.85}
            >
              <Text style={[styles.counterSendText, { color: counter ? theme.colors.bluePrimary : '#9CA3AF' }]}>Send</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.bestOfferRow}>
            <View>
              <Text style={styles.bestOfferLabel}>Best Offer</Text>
              <Text style={styles.bestOfferValue}>₹2,150/qtl</Text>
            </View>
            <TouchableOpacity style={styles.acceptBtn} onPress={accept} activeOpacity={0.85}>
              <Text style={styles.acceptText}>Accept</Text>
            </TouchableOpacity>
          </View>
        </View>

        <GoldBtn onPress={accept}>Proceed to Sale Confirmation {'→'}</GoldBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  chatCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, overflow: 'hidden', ...theme.shadows.sm },
  chatHeader: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], padding: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F3F4F6', backgroundColor: `${theme.colors.bluePrimary}06` },
  avatar: { width: 36, height: 36, borderRadius: theme.radius.full, backgroundColor: theme.gradients.blue.colors[0], alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#FFFFFF', fontWeight: theme.typography.weights.bold, fontSize: theme.typography.sizes.sm },
  chatBuyer: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  chatMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  onlineBadge: { paddingHorizontal: theme.spacing[2], paddingVertical: 2, borderRadius: theme.radius.full, backgroundColor: `${theme.colors.statusSuccess}20` },
  onlineText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
  messages: { padding: theme.spacing[4], gap: theme.spacing[3] },
  bubbleRow: { flexDirection: 'row' },
  bubbleRowYou: { justifyContent: 'flex-end' },
  bubbleRowBuyer: { justifyContent: 'flex-start' },
  bubble: { maxWidth: '78%', padding: theme.spacing[3], borderRadius: theme.radius.xl },
  bubbleYou: { backgroundColor: theme.colors.accentGold, borderBottomRightRadius: 4 },
  bubbleBuyer: { backgroundColor: '#F3F4F6', borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: theme.typography.sizes.xs },
  bubbleTextYou: { color: theme.colors.bluePrimary },
  bubbleTextBuyer: { color: theme.flowColors.grayDark },
  bubbleTime: { fontSize: 10, color: '#9CA3AF', marginTop: 2 },
  inputRow: { flexDirection: 'row', gap: theme.spacing[2], padding: theme.spacing[3], borderTopWidth: 1, borderTopColor: '#F3F4F6' },
  textInput: { flex: 1, paddingHorizontal: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.flowColors.grayLight, fontSize: theme.typography.sizes.sm, minHeight: 40, color: theme.flowColors.grayDark },
  sendBtn: { width: 40, height: 40, borderRadius: theme.radius.lg, backgroundColor: theme.gradients.gold.colors[0], alignItems: 'center', justifyContent: 'center' },
  sendGlyph: { fontSize: 16, color: theme.colors.bluePrimary },
  counterCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  counterTitle: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary, marginBottom: theme.spacing[3] },
  counterRow: { flexDirection: 'row', gap: theme.spacing[2], marginBottom: theme.spacing[3] },
  counterInput: { flex: 1, paddingHorizontal: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.flowColors.grayLight, fontSize: theme.typography.sizes.sm, minHeight: 44, color: theme.flowColors.grayDark },
  counterSendBtn: { paddingHorizontal: theme.spacing[4], borderRadius: theme.radius.lg, alignItems: 'center', justifyContent: 'center', minHeight: 44 },
  counterSendText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold },
  bestOfferRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: theme.spacing[3], borderRadius: theme.radius.lg, backgroundColor: `${theme.colors.statusSuccess}10` },
  bestOfferLabel: { fontSize: theme.typography.sizes.xs, color: '#6B7280' },
  bestOfferValue: { fontSize: theme.typography.sizes.base, fontWeight: theme.typography.weights.extrabold, color: theme.colors.statusSuccess },
  acceptBtn: { paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[2], borderRadius: theme.radius.lg, backgroundColor: theme.gradients.green.colors[0], minHeight: 40, alignItems: 'center', justifyContent: 'center' },
  acceptText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: '#FFFFFF' },
});
