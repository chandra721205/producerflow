import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme } from '../theme';
import { useFlow } from '../state/FlowContext';
import { Wrap, Hdr, InfoBox } from '../components';
import { COMMODITIES, COMMODITY_CATEGORIES, aiPrice } from '../data/producerFlowData';
import { REWARDS } from '../state/rewards';
import type { CommodityItem } from '../state/FlowContext';
import type { RootStackParamList } from '../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/**
 * S5 — Crop Selection. Direct port of source's `S5` (lines 517-563).
 *
 * Title: "Select Your Crop"
 * Search: local `q`, placeholder "Search 200+ commodities...", optional;
 *   category chips hidden when `q` is set.
 * Categories: local `cat`, default "Cereals".
 * Back: Hdr -> S4 (Dashboard).
 * Category chip: filter only, no navigation.
 * Commodity item: upd('commodity', item), go(farm, {amt:R.crop, why:'Crop: '+commodity}) -> S6.
 * State: reads/writes form.commodity.
 * Token: R.crop=5 on selection.
 * Re-entry: this is the target of S31's "Start Next Crop Season" loop.
 * Special UI: InfoBox referencing the current category; aiPrice() per item.
 * No bottom nav, no modal/menu, no direct Home, no validation, no notifications.
 */
export function CropSelectionScreen() {
  const navigation = useNavigation<Nav>();
  const { form, upd, addToks } = useFlow();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Cereals');

  const items: CommodityItem[] = useMemo(() => {
    if (q) {
      const needle = q.toLowerCase();
      return COMMODITIES.filter(c => c.fullName.toLowerCase().includes(needle)).slice(0, 15);
    }
    return COMMODITIES.filter(c => c.category === cat);
  }, [q, cat]);

  const selectCommodity = (item: CommodityItem) => {
    upd('commodity', item);
    addToks(REWARDS.crop, `Crop: ${item.commodity}`, 'Screen 5');
    navigation.navigate('FarmDetails');
  };

  return (
    <Wrap>
      <Hdr title="Select Your Crop" n={5} onBack={() => navigation.navigate('Dashboard')} sub="AI-powered price prediction" />
      <ScrollView contentContainerStyle={styles.content}>
        <InfoBox icon={'✨'} text={`Grok AI: ${cat} prices trending up. Recommended for this season.`} />

        <View style={styles.searchRow}>
          <Text style={styles.searchIcon}>{'\u{1F50D}'}</Text>
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search 200+ commodities..."
            style={styles.searchInput}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {!q ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
            {COMMODITY_CATEGORIES.map(c => (
              <TouchableOpacity
                key={c}
                onPress={() => setCat(c)}
                style={[styles.chip, cat === c ? styles.chipActive : null]}
              >
                <Text style={[styles.chipText, cat === c ? styles.chipTextActive : null]}>{c}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        ) : null}

        <View style={styles.list}>
          {items.map(item => (
            <TouchableOpacity
              key={item.key}
              style={[styles.item, form.commodity?.key === item.key ? styles.itemSelected : null]}
              onPress={() => selectCommodity(item)}
              activeOpacity={0.85}
            >
              <View>
                <Text style={styles.itemName}>{item.commodity}</Text>
                <Text style={styles.itemMeta}>
                  {item.variety} · {item.category}
                </Text>
              </View>
              <View style={styles.itemPriceWrap}>
                <Text style={styles.itemPrice}>{aiPrice(item.fullName)}</Text>
                <Text style={styles.itemPriceLabel}>AI Price</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </Wrap>
  );
}

const styles = StyleSheet.create({
  content: { padding: theme.spacing[4], gap: theme.spacing[4] },
  searchRow: { position: 'relative', justifyContent: 'center' },
  searchIcon: { position: 'absolute', left: theme.spacing[3], zIndex: 1, fontSize: 14 },
  searchInput: {
    paddingLeft: theme.spacing[8] + theme.spacing[1],
    paddingRight: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    borderColor: theme.flowColors.grayLight,
    backgroundColor: '#FFFFFF',
    fontSize: theme.typography.sizes.sm,
    minHeight: 48,
  },
  chipRow: { gap: theme.spacing[2], paddingBottom: 2 },
  chip: {
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.radius.full,
    backgroundColor: '#F3F4F6',
    minHeight: 32,
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: theme.colors.accentGold },
  chipText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.medium, color: theme.flowColors.grayMid },
  chipTextActive: { color: theme.colors.bluePrimary },
  list: { gap: theme.spacing[2] },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing[4],
    borderRadius: theme.radius.xl,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: 'transparent',
    minHeight: 60,
    ...theme.shadows.sm,
  },
  itemSelected: { borderColor: theme.colors.accentGold },
  itemName: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.semibold, color: theme.flowColors.grayDark },
  itemMeta: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF', marginTop: 2 },
  itemPriceWrap: { alignItems: 'flex-end' },
  itemPrice: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.bold, color: theme.colors.statusSuccess },
  itemPriceLabel: { fontSize: theme.typography.sizes.xs, color: '#9CA3AF' },
});
