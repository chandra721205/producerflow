import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { theme } from '../theme';

interface GoldBtnProps {
  children: React.ReactNode;
  onPress: () => void;
  disabled?: boolean;
  outline?: boolean;
  style?: ViewStyle;
}

/**
 * Primary CTA button. Source: `GoldBtn` (lines 190-196) — full-width, 52px
 * min-height, gold-gradient background (flat fallback pending gradient lib),
 * gray when disabled, transparent+border when `outline`. Spring tap animation
 * (hover 1.02 / tap 0.96 in source; RN has no hover, tap-only here).
 *
 * Prop renamed `onClick`->`onPress` to match RN convention (source uses the
 * DOM-style name) — behavior is unchanged.
 */
export function GoldBtn({ children, onPress, disabled, outline, style }: GoldBtnProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue: number) => {
    Animated.timing(scale, { toValue, duration: 120, useNativeDriver: true }).start();
  };

  const backgroundColor = outline ? 'transparent' : disabled ? '#D1D5DB' : theme.gradients.gold.colors[0];
  const textColor = outline ? theme.colors.bluePrimary : disabled ? '#9CA3AF' : theme.colors.bluePrimary;

  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      onPressIn={() => animateTo(0.96)}
      onPressOut={() => animateTo(1)}
    >
      <Animated.View
        style={[
          styles.btn,
          {
            backgroundColor,
            borderWidth: outline ? 2 : 0,
            borderColor: theme.colors.bluePrimary,
            transform: [{ scale }],
          },
          !outline && !disabled ? styles.shadow : null,
          style,
        ]}
      >
        <Text style={[styles.label, { color: textColor }]}>{children}</Text>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: '100%',
    minHeight: 52,
    borderRadius: theme.radius.xl, // Tailwind rounded-2xl = 16px
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[2],
    paddingHorizontal: theme.spacing[4],
  },
  shadow: {
    shadowColor: theme.colors.accentGold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.38,
    shadowRadius: 24,
    elevation: 6,
  },
  label: {
    fontFamily: theme.typography.fonts.label,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.bold,
  },
});
