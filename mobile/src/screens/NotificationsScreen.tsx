import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { Wrap, Hdr, GhostBtn } from '../components';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface NotificationItem {
  icon: string;
  title: string;
  desc: string;
  time: string;
  type: 'success' | 'info' | 'warning';
  unread: boolean;
}

// Source S32, lines 2320-2327 — all hardcoded, static demo notifications.
const NOTIFICATIONS: NotificationItem[] = [
  { icon: '\u{1F4B0}', title: 'Payment Received', desc: '₹2,41,500 credited to your account', time: '2 min ago', type: 'success', unread: true },
  { icon: '\u{1F4C8}', title: 'Price Alert', desc: 'Wheat prices up 5% in Ludhiana Mandi', time: '1 hr ago', type: 'info', unread: true },
  { icon: '✅', title: 'Quality Certificate', desc: 'Your NABL certificate is ready for download', time: '3 hr ago', type: 'success', unread: true },
  { icon: '\u{1F69B}', title: 'Transport Update', desc: 'Your shipment arrived at destination', time: '5 hr ago', type: 'info', unread: false },
  { icon: '\u{1F3E6}', title: 'KCC Application', desc: 'Kisan Credit Card application approved', time: '1 day ago', type: 'success', unread: false },
  { icon: '\u{1F327}\u{FE0F}', title: 'Weather Alert', desc: 'Heavy rain expected in next 48 hours', time: '2 days ago', type: 'warning', unread: false },
  { icon: '\u{1F1EE}\u{1F1F3}', title: 'PM-KISAN Benefit', desc: '₹2,000 credited to your Aadhaar-linked account', time: '3 days ago', type: 'success', unread: false },
];

const TYPE_COLORS: Record<NotificationItem['type'], string> = {
  success: theme.colors.statusSuccess,
  info: theme.colors.bluePrimary,
  warning: theme.colors.accentGoldDark,
};

/**
 * S32 — Notifications. Direct port of source's `S32` (lines 2317-2356).
 * Both the header back arrow and the bottom "Back to Dashboard" ghost
 * button target Dashboard, matching source exactly (this screen is only
 * ever entered from Dashboard's bell icon, and always returns there).
 */
export function NotificationsScreen() {
  const navigation = useNavigation<Nav>();
  const unreadCount = NOTIFICATIONS.filter(n => n.unread).length;

  return (
    <Wrap>
      <Hdr title="Notifications" n={32} onBack={() => navigation.navigate('Dashboard')} sub={`${unreadCount} unread`} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headRow}>
          <Text style={styles.unreadText}>{unreadCount} unread notifications</Text>
          {/* No onPress in source (decorative) — preserved as inert. */}
          <Text style={styles.markAllText}>Mark all read</Text>
        </View>

        {NOTIFICATIONS.map((n, i) => (
          <View
            key={i}
            style={[
              styles.card,
              n.unread ? { borderLeftWidth: 3, borderLeftColor: TYPE_COLORS[n.type] } : null,
            ]}
          >
            <Text style={styles.icon}>{n.icon}</Text>
            <View style={{ flex: 1, minWidth: 0 }}>
              <View style={styles.titleRow}>
                <Text style={styles.title}>{n.title}</Text>
                {n.unread ? <View style={[styles.unreadDot, { backgroundColor: TYPE_COLORS[n.type] }]} /> : null}
              </View>
              <Text style={styles.desc}>{n.desc}</Text>
              <Text style={styles.time}>{n.time}</Text>
            </View>
          </View>
        ))}

        <GhostBtn onPress={() => navigation.navigate('Dashboard')}>{'← Back to Dashboard'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[3] },
  headRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  unreadText: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  markAllText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.colors.blueLight },
  card: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing[3], backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  icon: { fontSize: 22 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  title: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: '#1F2937' },
  unreadDot: { width: 8, height: 8, borderRadius: theme.radius.full },
  desc: { fontSize: theme.typography.sizes.xs, color: '#6B7280', marginTop: 2 },
  time: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: theme.spacing[1] },
});
