import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { InfoBox } from '../components';
import { LANGUAGES, ROLES } from '../data/producerFlowData';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/**
 * S2 — Role. Direct port of source's `S2` (lines 349-389): back chevron to
 * S1, selected-language display, 8-role grid (auto-advances to S3 220ms
 * after tap), InfoBox hint. All 8 roles advance identically — no
 * role-based branching exists in source at this screen.
 */
export function RoleScreen() {
  const navigation = useNavigation<Nav>();
  const { lang, setRole } = useFlow();
  const currentLang = LANGUAGES[lang];

  const selectRole = (id: string) => {
    setRole(id);
    setTimeout(() => navigation.navigate('Welcome'), 220);
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.85}>
            <Text style={styles.backGlyph}>{'‹'}</Text>
          </TouchableOpacity>
          {currentLang ? (
            <Text style={styles.langLabel}>
              {currentLang.flag} {currentLang.nativeName}
            </Text>
          ) : null}
        </View>

        <View style={styles.heading}>
          <Text style={styles.title}>Select Your Role</Text>
          <Text style={styles.subtitle}>Multi-role · Change anytime in Settings</Text>
        </View>

        <View style={styles.grid}>
          {ROLES.map(r => (
            <TouchableOpacity
              key={r.id}
              style={styles.card}
              onPress={() => selectRole(r.id)}
              activeOpacity={0.85}
            >
              <Text style={styles.roleIcon}>{r.icon}</Text>
              <Text style={styles.roleLabel}>{r.label}</Text>
              <Text style={styles.roleSub}>{r.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <InfoBox icon={'\u{1F33E}'} text="Select Producer to begin the complete AI-powered crop trading journey." />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.gradients.bg.colors[0] },
  content: { padding: theme.spacing[6], paddingTop: theme.spacing[8] },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: theme.spacing[6] },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.xl,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.sm,
  },
  backGlyph: { fontSize: 24, fontWeight: '600', color: theme.flowColors.grayMid },
  langLabel: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  heading: { alignItems: 'center', marginBottom: theme.spacing[6] },
  title: {
    fontFamily: theme.typography.fonts.heading,
    fontSize: 26,
    fontWeight: theme.typography.weights.extrabold,
    color: theme.colors.bluePrimary,
    marginBottom: 4,
  },
  subtitle: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[3], marginBottom: theme.spacing[4] },
  card: {
    width: '47%',
    minHeight: 110,
    padding: theme.spacing[4],
    borderRadius: theme.radius.xl,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: 'transparent',
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  roleIcon: { fontSize: 36, marginBottom: theme.spacing[2] },
  roleLabel: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark, textAlign: 'center' },
  roleSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: 2, textAlign: 'center' },
});
