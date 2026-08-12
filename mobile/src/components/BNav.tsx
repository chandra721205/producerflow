import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../theme';
import type { BottomTabId } from '../state/FlowContext';

interface BNavTab {
  id: BottomTabId;
  glyph: string;
  label: string;
  /** Source screen number this tab targets (from `SCREENS`) — matches Section 7 verification exactly. */
  n: number;
}

// Direct port of source's BNav `tabs` array (lines 238-244) — verified
// against SCREENS in Phase 3A Section 7: Home->4, Crops->5, Trade->22,
// Wallet->30, Profile->33.
//
// Icon fidelity (no dependency installed, per direction): Home/Trade/Wallet
// use colorable Unicode text glyphs (respond to the active/inactive tint,
// matching source's icon color-change behavior); Crops/Profile fall back to
// emoji since no adequate colorable equivalent exists — documented gap,
// these two will NOT visually tint when their tab is active.
const TABS: BNavTab[] = [
  { id: 'home', glyph: '⌂', label: 'Home', n: 4 }, // ⌂ house symbol (colorable)
  { id: 'crops', glyph: '\u{1F331}', label: 'Crops', n: 5 }, // 🌱 emoji (not colorable — documented gap)
  { id: 'trade', glyph: '↗', label: 'Trade', n: 22 }, // ↗ north-east arrow (colorable)
  { id: 'wallet', glyph: '¤', label: 'Wallet', n: 30 }, // ¤ currency sign (colorable)
  { id: 'profile', glyph: '\u{1F464}', label: 'Profile', n: 33 }, // 👤 emoji (not colorable — documented gap)
];

interface BNavProps {
  active: string;
  onNav: (id: BottomTabId, n: number) => void;
  /**
   * Preserved for exact source-prop parity (source line 237) — NOT invoked
   * anywhere in source's own BNav JSX either (confirmed dead prop, Phase 3A
   * Section 7/K). Left unused here too rather than inventing new behavior.
   */
  onNotif?: () => void;
}

/**
 * Bottom tab bar. Source: `BNav` (lines 236-257) — fixed bottom, 5 tabs,
 * active-tab gold tint. Rendered only on Dashboard/Reports/Profile in
 * source (not a persistent app-wide shell) — confirmed presentational,
 * not a navigator (Phase 2B decision, re-verified Phase 3A Section 7).
 *
 * Icon glyphs: see TABS comment above for the per-tab fidelity approach
 * (colorable Unicode text glyphs where a reasonable equivalent exists,
 * emoji fallback where none does).
 */
export function BNav({ active, onNav }: BNavProps) {
  return (
    <View style={styles.bar}>
      {TABS.map(tab => {
        const isActive = active === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            onPress={() => onNav(tab.id, tab.n)}
            style={[styles.tab, isActive ? styles.tabActive : null]}
            activeOpacity={0.8}
          >
            <Text style={[styles.glyph, isActive ? styles.glyphActive : null]}>{tab.glyph}</Text>
            <Text style={[styles.label, isActive ? styles.labelActive : null]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingHorizontal: theme.spacing[1],
    paddingVertical: theme.spacing[2],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.07,
    shadowRadius: 20,
    elevation: 8,
  },
  tab: {
    minWidth: 52,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.radius.xl, // rounded-xl = 16px
  },
  tabActive: {
    backgroundColor: `${theme.colors.accentGold}15`,
  },
  glyph: { fontSize: 18, color: theme.flowColors.grayMid },
  glyphActive: { color: theme.colors.accentGoldDark },
  label: { fontSize: 10, color: theme.flowColors.grayMid, fontWeight: '400' },
  labelActive: { color: theme.colors.accentGoldDark, fontWeight: '700' },
});
