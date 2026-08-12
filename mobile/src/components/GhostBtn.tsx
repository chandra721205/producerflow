import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { theme } from '../theme';

interface GhostBtnProps {
  children: React.ReactNode;
  onPress: () => void;
  style?: ViewStyle;
}

/**
 * Secondary/Skip CTA. Source: `GhostBtn` (lines 198-204) — full-width, 44px
 * min-height, `rgba(0,0,0,0.04)` background, gray text.
 *
 * Prop renamed `onClick`->`onPress` to match RN convention — behavior unchanged.
 */
export function GhostBtn({ children, onPress, style }: GhostBtnProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue: number) => {
    Animated.timing(scale, { toValue, duration: 120, useNativeDriver: true }).start();
  };

  return (
    <Pressable onPress={onPress} onPressIn={() => animateTo(0.96)} onPressOut={() => animateTo(1)}>
      <Animated.View style={[styles.btn, { transform: [{ scale }] }, style]}>
        <Text style={styles.label}>{children}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: '100%',
    minHeight: 44,
    borderRadius: theme.radius.xl, // Tailwind rounded-2xl = 16px
    backgroundColor: 'rgba(0,0,0,0.04)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[2],
    paddingHorizontal: theme.spacing[4],
  },
  label: {
    fontFamily: theme.typography.fonts.label,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
    color: theme.flowColors.grayDark,
  },
});
