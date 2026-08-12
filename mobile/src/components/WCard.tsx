import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';
import type { WalletState } from '../state/FlowContext';

interface WCardProps {
  wallet: WalletState;
  onPress?: () => void;
}

/**
 * Wallet balance card. Source: `WCard` (lines 219-234) — gold-gradient card
 * (flat fallback pending gradient lib), animated shimmer sweep (3.5s linear
 * loop), balance + transaction count, rotating/pulsing coin icon.
 *
 * Icon fidelity: no dependency was installed (per direction). Uses "¤"
 * (generic currency sign, U+00A4) instead of source's `Coins` lucide icon —
 * a true text glyph that responds to `color` styling, unlike a fixed-color
 * emoji. Documented as an approximation, not exact lucide parity.
 */
export function WCard({ wallet, onPress }: WCardProps) {
  const shimmer = useRef(new Animated.Value(0)).current;
  const coinRotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const shimmerLoop = Animated.loop(
      Animated.timing(shimmer, {
        toValue: 1,
        duration: 3500,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    const coinLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(coinRotate, { toValue: 1, duration: 1250, useNativeDriver: true }),
        Animated.timing(coinRotate, { toValue: 0, duration: 1250, useNativeDriver: true }),
      ])
    );
    shimmerLoop.start();
    coinLoop.start();
    return () => {
      shimmerLoop.stop();
      coinLoop.stop();
    };
  }, [shimmer, coinRotate]);

  const shimmerTranslate = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [-260, 260],
  });
  const coinRotateDeg = coinRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '8deg'],
  });

  const Container = onPress ? Pressable : View;

  return (
    <Container onPress={onPress} style={styles.card}>
      <Animated.View
        pointerEvents="none"
        style={[styles.shimmer, { transform: [{ translateX: shimmerTranslate }] }]}
      />
      <View style={styles.row}>
        <View>
          <Text style={styles.label}>Tradie Tokens</Text>
          <Text style={styles.balance}>{wallet.balance}</Text>
          <Text style={styles.subtext}>{wallet.transactions.length} transactions</Text>
        </View>
        <Animated.Text style={[styles.coinGlyph, { transform: [{ rotate: coinRotateDeg }] }]}>
          {'¤'}
        </Animated.Text>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: theme.radius.xl, // rounded-2xl = 16px
    padding: theme.spacing[5],
    backgroundColor: theme.gradients.gold.colors[0],
    overflow: 'hidden',
    shadowColor: theme.colors.accentGold,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 32,
    elevation: 6,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 120,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  balance: {
    color: '#FFFFFF',
    fontSize: theme.typography.sizes['3xl'],
    fontWeight: theme.typography.weights.extrabold,
  },
  subtext: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: theme.typography.sizes.xs,
    marginTop: 2,
  },
  coinGlyph: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    opacity: 0.85,
  },
});
