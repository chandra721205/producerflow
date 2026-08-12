import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { theme } from '../theme';

interface WrapProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

/**
 * Full-page container. Source: `Wrap` (lines 157-159) — `min-h-screen pb-24`
 * with `T.gradientBg` background.
 *
 * True gradient rendering needs a gradient library (react-native-linear-gradient
 * or expo-linear-gradient — not installed, pending approval per Phase 3B scope).
 * Uses the gradient's first stop as a flat fallback background in the meantime.
 */
export function Wrap({ children, style }: WrapProps) {
  return <View style={[styles.wrap, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    paddingBottom: theme.spacing[24], // pb-24 = 96px
    backgroundColor: theme.gradients.bg.colors[0],
  },
});
