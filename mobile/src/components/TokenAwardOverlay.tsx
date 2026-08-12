import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';

/**
 * Global "+N tokens" celebration overlay. Source: inline in the main render
 * (lines 2510-2519) — full-screen, non-blocking (`pointer-events-none`),
 * shown whenever `showTokAnim` is true (driven by any `addToks()` call via
 * FlowContext), burst-scale animated coin in a gold circle.
 *
 * Mount this once near the root (inside FlowProvider, above the navigator)
 * so it works across every screen exactly as it does in source.
 *
 * Icon fidelity: no dependency was installed (per direction). Uses "¤"
 * (generic currency sign, U+00A4) instead of source's `Coins` lucide icon —
 * a true text glyph that responds to `color` styling, unlike a fixed-color
 * emoji. Documented as an approximation, not exact lucide parity.
 */
export function TokenAwardOverlay() {
  const { showTokAnim } = useFlow();
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (showTokAnim) {
      scale.setValue(0);
      opacity.setValue(1);
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.4, duration: 280, useNativeDriver: true }),
        Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 4 }),
      ]).start();
    } else {
      Animated.timing(opacity, { toValue: 0, duration: 220, useNativeDriver: true }).start();
    }
  }, [showTokAnim, scale, opacity]);

  if (!showTokAnim) return null;

  return (
    <Animated.View pointerEvents="none" style={[styles.overlay, { opacity }]}>
      <Animated.View style={[styles.burst, { transform: [{ scale }] }]}>
        <Text style={styles.coinGlyph}>{'¤'}</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  burst: {
    width: 80,
    height: 80,
    borderRadius: theme.radius.full,
    backgroundColor: theme.gradients.gold.colors[0],
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.accentGold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.55,
    shadowRadius: 32,
    elevation: 10,
  },
  coinGlyph: { fontSize: 36, fontWeight: '700', color: '#FFFFFF' },
});
