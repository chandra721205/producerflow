import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import type { BottomTabId } from '../state/FlowContext';
import { Wrap, Hdr, GhostBtn, BNav } from '../components';
import { LANGUAGES } from '../data/producerFlowData';
import { SCREEN_ROUTE_BY_NUMBER } from '../navigation/types';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/**
 * S33 — Profile & Settings. Direct port of source's `S33`
 * (lines 2358-2439). One of only 3 screens rendering `BNav` inline
 * (Dashboard/Reports/Profile — see `navigation/types.ts`), and here it is
 * passed the literal `active="profile"`, matching source's hardcoded
 * string (line 2436), NOT the shared `activeNav` state that Dashboard and
 * Reports read instead — a source quirk reproduced exactly.
 *
 * "Notifications" / "Dark Mode" / "Privacy Mode" preference rows are
 * no-ops in source (`action: () => {}`); only "Language" actually does
 * anything (toggles the inline picker). Preserved as-is.
 */
export function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const { form, wallet, lang, setLang, setActiveNav } = useFlow();
  const [editLang, setEditLang] = useState(false);

  const goToScreen = (screenNumber: number) => {
    navigation.navigate(SCREEN_ROUTE_BY_NUMBER[screenNumber] as never);
  };
  const goTab = (id: BottomTabId, screenNumber: number) => {
    setActiveNav(id);
    goToScreen(screenNumber);
  };
  const returnToDashboard = () => {
    setActiveNav('home');
    navigation.navigate('Dashboard');
  };

  const sections: { title: string; items: [string, string][] }[] = [
    {
      title: 'Personal Information',
      items: [
        ['Full Name', 'Rajesh Kumar'],
        ['Mobile', '+91 98765 43210'],
        ['Email', 'rajesh@example.com'],
        ['Village', 'Alipur, Punjab'],
      ],
    },
    {
      title: 'KYC & Documents',
      items: [
        ['Aadhaar', 'XXXX-XXXX-4521 ✅'],
        ['PAN', 'XXXXX1234X ✅'],
        ['Bank Account', 'SBI •••• 4521 ✅'],
        ['Land Records', '2 docs uploaded ✅'],
      ],
    },
    {
      title: 'Farm Details',
      items: [
        ['Total Land', `${form.acres || '5.5'} Acres`],
        ['Soil Type', form.soil || 'Alluvial'],
        ['Water Source', form.water || 'Borewell'],
        ['Survey No.', form.surveyNo || '123/4A'],
      ],
    },
  ];

  const prefs: { l: string; v: string; action: () => void }[] = [
    { l: 'Language', v: LANGUAGES[lang]?.nativeName || 'English', action: () => setEditLang(!editLang) },
    { l: 'Notifications', v: 'Enabled', action: () => {} },
    { l: 'Dark Mode', v: 'Off', action: () => {} },
    { l: 'Privacy Mode', v: 'Off', action: () => {} },
  ];

  return (
    <Wrap>
      <Hdr title="Profile & Settings" n={33} onBack={returnToDashboard} sub="Account & preferences" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>RK</Text>
          </View>
          <Text style={styles.name}>Rajesh Kumar</Text>
          <Text style={styles.role}>{'\u{1F33E}'} Producer · Alipur, Punjab</Text>
          <View style={styles.statsRow}>
            <View style={styles.statCol}>
              <Text style={[styles.statValue, { color: theme.colors.bluePrimary }]}>{wallet.balance}</Text>
              <Text style={styles.statLabel}>Tokens</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statCol}>
              <Text style={[styles.statValue, { color: theme.colors.statusSuccess }]}>3</Text>
              <Text style={styles.statLabel}>Seasons</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statCol}>
              <Text style={[styles.statValue, { color: theme.colors.accentGoldDark }]}>4.8★</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
          </View>
        </View>

        {sections.map(sec => (
          <View key={sec.title} style={styles.sectionCard}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>{sec.title}</Text>
            </View>
            {sec.items.map(([l, v]) => (
              <View key={l} style={styles.row}>
                <Text style={styles.rowLabel}>{l}</Text>
                <Text style={styles.rowValue}>{v}</Text>
              </View>
            ))}
          </View>
        ))}

        <View style={styles.sectionCard}>
          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Preferences</Text>
          </View>
          {prefs.map(p => (
            <TouchableOpacity key={p.l} onPress={p.action} style={styles.prefRow} activeOpacity={0.85}>
              <Text style={styles.rowLabel}>{p.l}</Text>
              <View style={styles.prefValueRow}>
                <Text style={styles.rowValue}>{p.v}</Text>
                <Text style={styles.chevron}>{'›'}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {editLang ? (
          <View style={styles.langCard}>
            <View style={styles.langGrid}>
              {Object.entries(LANGUAGES).map(([code, { flag, nativeName }]) => (
                <TouchableOpacity
                  key={code}
                  onPress={() => {
                    setLang(code);
                    setEditLang(false);
                  }}
                  style={[styles.langTile, { borderColor: lang === code ? theme.colors.accentGold : theme.flowColors.grayLight }]}
                  activeOpacity={0.85}
                >
                  <Text style={styles.langFlag}>{flag}</Text>
                  <Text style={styles.langName}>{nativeName}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : null}

        <View style={{ gap: theme.spacing[2] }}>
          <TouchableOpacity style={styles.linkRow} onPress={() => navigation.navigate('HelpSupport')} activeOpacity={0.85}>
            <Text style={[styles.linkIcon, { color: theme.colors.bluePrimary }]}>{'\u{2753}'}</Text>
            <Text style={styles.linkText}>Help & Support</Text>
            <Text style={styles.chevron}>{'›'}</Text>
          </TouchableOpacity>
          {/* No onPress in source (decorative) — preserved as inert. */}
          <View style={styles.linkRow}>
            <Text style={[styles.linkIcon, { color: theme.colors.accentGoldDark }]}>{'\u{1F4E4}'}</Text>
            <Text style={styles.linkText}>Refer & Earn</Text>
            <Text style={styles.chevron}>{'›'}</Text>
          </View>
        </View>

        <GhostBtn onPress={returnToDashboard}>{'← Back to Dashboard'}</GhostBtn>
      </ScrollView>
      <BNav active="profile" onNav={goTab} onNotif={() => goToScreen(32)} />
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], paddingBottom: theme.spacing[24], gap: theme.spacing[4] },
  profileCard: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[5], ...theme.shadows.sm },
  avatar: { width: 64, height: 64, borderRadius: theme.radius.full, backgroundColor: theme.gradients.blue.colors[0], alignItems: 'center', justifyContent: 'center', marginBottom: theme.spacing[3] },
  avatarText: { color: '#FFFFFF', fontSize: theme.typography.sizes.xl, fontWeight: theme.typography.weights.extrabold },
  name: { fontFamily: theme.typography.fonts.heading, fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.extrabold, color: theme.colors.bluePrimary },
  role: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: theme.spacing[1] },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[4], marginTop: theme.spacing[3] },
  statCol: { alignItems: 'center' },
  statValue: { fontSize: theme.typography.sizes.base, fontWeight: theme.typography.weights.extrabold },
  statLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  divider: { width: 1, height: 32, backgroundColor: '#F3F4F6' },
  sectionCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, overflow: 'hidden', ...theme.shadows.sm },
  sectionHead: { paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  sectionTitle: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayMid, textTransform: 'uppercase', letterSpacing: 0.5 },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  rowLabel: { fontSize: theme.typography.sizes.xs, color: '#6B7280' },
  rowValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: '#374151' },
  prefRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: '#F9FAFB', minHeight: 48 },
  prefValueRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  chevron: { fontSize: 16, color: '#D1D5DB' },
  langCard: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.md },
  langGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  langTile: { width: '47%', padding: theme.spacing[3], borderRadius: theme.radius.lg, borderWidth: 2, minHeight: 52, justifyContent: 'center' },
  langFlag: { fontSize: 18 },
  langName: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: '#374151' },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], padding: theme.spacing[4], backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, minHeight: 52, ...theme.shadows.sm },
  linkIcon: { fontSize: 18 },
  linkText: { flex: 1, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.semibold, color: '#374151' },
});
