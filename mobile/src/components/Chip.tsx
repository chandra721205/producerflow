import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

interface ChipProps {
  amount: number;
}

/**
 * Reward-preview pill. Source: `Chip` (lines 213-217) — coin icon + `+amount`,
 * gold-tinted pill.
 *
 * Icon fidelity: no dependency was installed (per direction). Uses "¤"
 * (generic currency sign, U+00A4) instead of source's `Coins` lucide icon —
 * chosen over an emoji coin because it is a true text glyph that responds
 * to `color` styling (matched to accentGoldDark below), where a colored
 * emoji cannot. Documented as an approximation, not exact lucide parity.
 */
export function Chip({ amount }: ChipProps) {
  return (
    <View style={styles.chip}>
      <Text style={styles.coinGlyph}>{'¤'}</Text>
      <Text style={styles.text}>+{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: 2,
    borderRadius: theme.radius.full,
    backgroundColor: `${theme.colors.accentGold}22`,
    borderWidth: 1,
    borderColor: `${theme.colors.accentGold}40`,
  },
  coinGlyph: { fontSize: 10, fontWeight: '700', color: theme.colors.accentGoldDark },
  text: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.accentGoldDark,
  },
});
