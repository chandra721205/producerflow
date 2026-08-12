import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../theme';
import { TOTAL_SCREENS } from './types';
import type { RootStackScreenName } from './types';

const { colors, typography, spacing, radius } = theme;

/**
 * Minimal structural props shared by any React Navigation screen prop
 * object (native-stack today; kept loose so it also works from a future
 * tab navigator without cross-navigator type friction).
 */
interface PlaceholderScreenProps {
  navigation: {
    goBack: () => void;
    canGoBack: () => boolean;
  };
  screenNumber: number;
  routeName: RootStackScreenName | string;
}

/**
 * Temporary Foundation-phase placeholder screen (Phase 2B — navigation
 * only). Proves that every one of the 34 Figma-flow routes resolves and
 * is reachable/back-navigable through the real navigation graph. It does
 * NOT implement any screen's actual fields, buttons, or gating logic,
 * and does not change the eventual route structure — real screen UI
 * ships one screen at a time in a later phase.
 */
export function PlaceholderScreen({ navigation, screenNumber, routeName }: PlaceholderScreenProps) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeLabel}>{screenNumber}/{TOTAL_SCREENS}</Text>
        </View>
        <Text style={styles.title}>{routeName}</Text>
        <Text style={styles.sub}>
          Navigation-foundation placeholder — screen UI not yet implemented.
        </Text>
        {navigation.canGoBack() && (
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.85}>
            <Text style={styles.backLabel}>← Back</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surfacePrimary },
  content: { flexGrow: 1, alignItems: 'center', justifyContent: 'center', padding: spacing[6] },
  badge: {
    backgroundColor: `${colors.accentGold}25`,
    borderWidth: 1,
    borderColor: `${colors.accentGold}40`,
    borderRadius: radius.full,
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1],
    marginBottom: spacing[3],
  },
  badgeLabel: {
    fontFamily: typography.fonts.label,
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.accentGoldDark,
  },
  title: {
    fontFamily: typography.fonts.heading,
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.bold,
    color: colors.bluePrimary,
    marginBottom: spacing[2],
    textAlign: 'center',
  },
  sub: {
    fontFamily: typography.fonts.body,
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing[6],
  },
  backBtn: {
    paddingHorizontal: spacing[6],
    paddingVertical: spacing[3],
    borderRadius: radius['2xl'],
    backgroundColor: colors.secondary,
    minHeight: 44,
    justifyContent: 'center',
  },
  backLabel: {
    fontFamily: typography.fonts.label,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    color: colors.bluePrimary,
  },
});
