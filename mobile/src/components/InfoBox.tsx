import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';

interface InfoBoxProps {
  /** Source's `icon` prop is a plain emoji string, not a lucide component — no icon-library dependency needed here. */
  icon?: string;
  text: string;
  accent?: string;
}

/**
 * Info/AI-tip callout. Source: `InfoBox` (lines 206-211) — accent-tinted
 * background/border, optional leading emoji, body text.
 */
export function InfoBox({ icon, text, accent = theme.colors.accentGold }: InfoBoxProps) {
  return (
    <View style={[styles.box, { backgroundColor: `${accent}10`, borderColor: `${accent}25` }]}>
      {icon ? <Text style={styles.icon}>{icon}</Text> : null}
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: theme.spacing[2] + 2,
    padding: theme.spacing[3] + 2,
    borderRadius: theme.radius.xl, // rounded-2xl = 16px
    borderWidth: 1,
  },
  icon: {
    fontSize: 16,
    marginTop: 1,
  },
  text: {
    flex: 1,
    fontSize: theme.typography.sizes.xs,
    color: theme.flowColors.grayDark,
    lineHeight: theme.typography.sizes.xs * theme.typography.lineHeights.relaxed,
  },
});
