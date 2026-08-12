import React, { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox, GoldBtn, GhostBtn, Chip } from '../components';
import { REWARDS } from '../state/rewards';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const CAPTURE_TILES = [
  { key: 'photo', glyph: '\u{1F4F7}', label: 'Photo' },
  { key: 'video', glyph: '\u{1F4E4}', label: 'Video' },
  { key: 'qr', glyph: '\u{1F531}', label: 'QR Scan' },
];

const RESULT_ROWS = [
  { label: 'Crop Health', value: '87%' },
  { label: 'Pest Risk', value: 'Low' },
  { label: 'Growth Stage', value: 'Tillering' },
];

/**
 * S13 — Media Capture & Journal. Direct port of source's `S13`
 * (lines 1126-1182). All 3 capture tiles call the identical handler in
 * source (no differentiation between Photo/Video/QR) — preserved exactly.
 */
export function MediaCaptureScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks, screenToksRef } = useFlow();
  const [analyzing, setAnalyzing] = useState(false);
  const [done, setDone] = useState<boolean>(!!form.mediaUploaded);

  const run = () => {
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setDone(true);
      upd('mediaUploaded', true);
    }, 2500);
  };

  return (
    <Wrap>
      <Hdr title="Media Capture & Journal" n={13} onBack={() => navigation.navigate('ServicesBooking')} sub="AI-powered crop analysis" onDraft={() => {}} />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox
          icon={'\u{1F4F8}'}
          text="Upload photos/videos for Grok AI to analyze crop health, detect pests, and predict quality grade."
          accent={theme.colors.bluePrimary}
        />

        <View style={styles.card}>
          <View style={styles.tileRow}>
            {CAPTURE_TILES.map(t => (
              <TouchableOpacity key={t.key} style={styles.tile} onPress={run} activeOpacity={0.85}>
                <Text style={styles.tileGlyph}>{t.glyph}</Text>
                <Text style={styles.tileLabel}>{t.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {analyzing ? (
            <View style={styles.stateBlock}>
              <ActivityIndicator size="small" color={theme.colors.accentGoldDark} />
              <Text style={styles.stateTitle}>Grok AI Analyzing...</Text>
            </View>
          ) : done ? (
            <View style={styles.resultBlock}>
              {RESULT_ROWS.map(r => (
                <View key={r.label} style={styles.resultRow}>
                  <Text style={styles.resultLabel}>{r.label}</Text>
                  <Text style={styles.resultValue}>{r.value}</Text>
                </View>
              ))}
              <View style={styles.doneRow}>
                <Text style={styles.doneGlyph}>{'✅'}</Text>
                <Text style={styles.doneText}>Analysis Complete</Text>
                <Chip amount={REWARDS.media} />
              </View>
            </View>
          ) : (
            <View style={styles.emptyBlock}>
              <Text style={styles.emptyGlyph}>{'\u{1F4E4}'}</Text>
              <Text style={styles.emptyText}>Tap above to capture or upload</Text>
            </View>
          )}
        </View>

        <GoldBtn
          onPress={() => {
            // Guarded by screenToksRef (same one-time-per-screen mechanism as
            // S3/S4) so navigating back to this screen and pressing Continue
            // again can't re-award — react-navigation's native-stack keeps
            // this screen mounted on back-navigation, unlike source's
            // remount-per-visit SPA model.
            if (!screenToksRef.current.has(13)) {
              screenToksRef.current.add(13);
              addToks(REWARDS.media, 'Media Captured', 'Screen 13');
            }
            navigation.navigate('AIQuality');
          }}
          disabled={!done}
        >
          Continue to AI Quality Check {'→'}
        </GoldBtn>
        <GhostBtn onPress={() => navigation.navigate('AIQuality')}>Skip for Now {'→'}</GhostBtn>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  card: { backgroundColor: '#FFFFFF', borderRadius: theme.radius.xl, padding: theme.spacing[4], ...theme.shadows.sm },
  tileRow: { flexDirection: 'row', gap: theme.spacing[3], marginBottom: theme.spacing[4] },
  tile: { flex: 1, alignItems: 'center', gap: theme.spacing[2], paddingVertical: theme.spacing[4], borderRadius: theme.radius.lg, borderWidth: 2, borderStyle: 'dashed', borderColor: theme.flowColors.grayLight, minHeight: 80, justifyContent: 'center' },
  tileGlyph: { fontSize: 22 },
  tileLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  stateBlock: { alignItems: 'center', paddingVertical: theme.spacing[4], gap: theme.spacing[2] },
  stateTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.bluePrimary },
  resultBlock: { gap: theme.spacing[1] },
  resultRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: theme.spacing[1] + 2, borderBottomWidth: 1, borderBottomColor: '#F9FAFB' },
  resultLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
  resultValue: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
  doneRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], marginTop: theme.spacing[1] },
  doneGlyph: { fontSize: 14 },
  doneText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.colors.statusSuccess },
  emptyBlock: { alignItems: 'center', paddingVertical: theme.spacing[6], borderWidth: 2, borderStyle: 'dashed', borderColor: theme.flowColors.grayLight, borderRadius: theme.radius.lg, gap: theme.spacing[2] },
  emptyGlyph: { fontSize: 26, color: '#D1D5DB' },
  emptyText: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
});
