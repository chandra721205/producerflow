import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { LANGUAGES } from '../data/producerFlowData';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/**
 * S1 — Language. Direct port of TRADIEProducerFlowPrototypeRefined.tsx's
 * `S1` (lines 311-346): 7 language tiles, auto-advances to S2 (Role) 220ms
 * after selection. No Hdr (source doesn't use it here), no back button
 * (this is the flow's entry screen), no fields, no validation.
 *
 * Gap (documented, not invented): source conditionally renders a Close("X")
 * button when an `onClose` prop is passed (used when this screen is
 * embedded standalone in the web demo harness). This RN app has no
 * equivalent embedding context/prop, so the button is omitted rather than
 * inventing a destination for it.
 */
export function LanguageScreen() {
  const navigation = useNavigation<Nav>();
  const { setLang } = useFlow();

  const selectLanguage = (code: string) => {
    setLang(code);
    setTimeout(() => navigation.navigate('Role'), 220);
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoGlyph}>{'\u{1F343}'}</Text>
          </View>
          <Text style={styles.title}>TRADIE</Text>
          <Text style={styles.subtitle}>Enterprise Commodity Trading Platform</Text>
          <Text style={styles.instruction}>Choose Your Language / भाषा चुनें</Text>
        </View>

        <View style={styles.grid}>
          {Object.entries(LANGUAGES).map(([code, { flag, nativeName }]) => (
            <TouchableOpacity
              key={code}
              style={styles.tile}
              onPress={() => selectLanguage(code)}
              activeOpacity={0.85}
            >
              <Text style={styles.flag}>{flag}</Text>
              <Text style={styles.nativeName}>{nativeName}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoIconWrap}>
            <Text style={styles.infoIcon}>{'\u{1F3A4}'}</Text>
          </View>
          <Text style={styles.infoText}>Voice Input Available</Text>
          <Text style={styles.infoSub}>All screens</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  // Source: custom full-bleed gradient `linear-gradient(135deg,#FFFDE7,#FFF9C4,#FFF3E0)`
  // — flat fallback to the first stop pending a gradient library (Phase 3B decision).
  screen: { flex: 1, backgroundColor: '#FFFDE7' },
  content: { padding: theme.spacing[6], paddingTop: theme.spacing[8] + theme.spacing[8] },
  hero: { alignItems: 'center', marginBottom: theme.spacing[8] },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: theme.radius['2xl'],
    backgroundColor: theme.gradients.gold.colors[0],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing[4],
  },
  logoGlyph: { fontSize: 48 },
  title: {
    fontFamily: theme.typography.fonts.heading,
    fontSize: 36,
    fontWeight: theme.typography.weights.extrabold,
    color: '#2C3E50',
    marginBottom: theme.spacing[2],
  },
  subtitle: { fontSize: theme.typography.sizes.sm, color: theme.flowColors.grayMid },
  instruction: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: 4 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[3],
    marginBottom: theme.spacing[6],
  },
  tile: {
    width: '47%',
    padding: theme.spacing[4],
    borderRadius: theme.radius.xl,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    minHeight: 80,
    ...theme.shadows.sm,
  },
  flag: { fontSize: 36, marginBottom: theme.spacing[1] },
  nativeName: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.flowColors.grayDark },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing[4],
    backgroundColor: '#FFFFFF',
    borderRadius: theme.radius.xl,
    ...theme.shadows.sm,
  },
  infoIconWrap: {
    width: 32,
    height: 32,
    borderRadius: theme.radius.lg,
    backgroundColor: `${theme.colors.accentGold}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing[3],
  },
  infoIcon: { fontSize: 14 },
  infoText: { flex: 1, fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  infoSub: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
});
