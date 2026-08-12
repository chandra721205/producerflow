import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../theme';

const TOTAL_SCREENS = 34; // matches source T.TOTAL (line 29)

interface HdrProps {
  title: string;
  /** Screen number (1-34), matches source's `n` prop. */
  n: number;
  onBack: () => void;
  sub?: string;
  onDraft?: () => void;
}

/**
 * Sticky screen header. Source: `Hdr` (lines 161-188) — back button, title
 * (+ optional subtitle), optional "Draft" pill, "n/34" gold badge, and an
 * animated progress bar.
 *
 * Back icon uses a text glyph placeholder pending approval of
 * lucide-react-native (source uses a rotated ChevronRight, line 165).
 */
export function Hdr({ title, n, onBack, sub, onDraft }: HdrProps) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: (n / TOTAL_SCREENS) * 100,
      duration: 500,
      useNativeDriver: false, // animating `width` cannot use the native driver
    }).start();
  }, [n, progress]);

  const widthInterpolated = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.85}>
          <Text style={styles.backGlyph}>{'‹'}</Text>
        </TouchableOpacity>

        <View style={styles.titleBlock}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {sub ? (
            <Text style={styles.sub} numberOfLines={1}>
              {sub}
            </Text>
          ) : null}
        </View>

        <View style={styles.rightRow}>
          {onDraft ? (
            <TouchableOpacity onPress={onDraft} style={styles.draftBtn} activeOpacity={0.85}>
              <Text style={styles.draftText}>Draft</Text>
            </TouchableOpacity>
          ) : null}
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {n}/{TOTAL_SCREENS}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, { width: widthInterpolated }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    ...theme.shadows.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.xl, // Tailwind rounded-xl = 16px
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backGlyph: {
    fontSize: 26,
    color: theme.flowColors.grayMid,
    fontWeight: '600',
  },
  titleBlock: { flex: 1, minWidth: 0 },
  title: {
    fontFamily: theme.typography.fonts.heading,
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.bluePrimary,
  },
  sub: {
    fontSize: theme.typography.sizes.xs,
    color: theme.flowColors.grayMid,
    marginTop: 1,
  },
  rightRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[1] + 2 },
  draftBtn: {
    paddingHorizontal: theme.spacing[2] + 2,
    paddingVertical: theme.spacing[1] + 2,
    borderRadius: theme.radius.lg, // rounded-lg = 12px
    borderWidth: 1,
    borderColor: theme.flowColors.grayLight,
    minHeight: 32,
    justifyContent: 'center',
  },
  draftText: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
    color: theme.flowColors.grayMid,
  },
  badge: {
    paddingHorizontal: theme.spacing[2] + 2,
    paddingVertical: theme.spacing[1],
    borderRadius: theme.radius.full,
    backgroundColor: `${theme.colors.accentGold}25`,
    borderWidth: 1,
    borderColor: `${theme.colors.accentGold}40`,
  },
  badgeText: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.accentGoldDark,
  },
  progressTrack: {
    marginHorizontal: theme.spacing[4],
    marginBottom: theme.spacing[2],
    height: 6,
    borderRadius: theme.radius.full,
    backgroundColor: '#F3F4F6',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: theme.radius.full,
    backgroundColor: theme.gradients.gold.colors[0], // flat fallback for gradientGold (consistent with other components)
  },
});
