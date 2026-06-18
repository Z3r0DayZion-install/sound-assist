import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getOutfitSuggestion } from './weatherOutfit';
import { getLabelStyle } from './themeStyles';

function renderPills(items, theme) {
  return items.map((item) => (
    <View
      key={item}
      style={[
        styles.pill,
        {
          backgroundColor: theme.cardBgStrong || theme.cardBg,
          borderColor: theme.cardBorder,
        },
      ]}
    >
      <Text style={[styles.pillText, { color: theme.textPrimary, fontFamily: theme.fontFamily }]}>{item}</Text>
    </View>
  ));
}

export default function OutfitSuggestion({ tempC, condition, windSpeed, hourlySlots, theme }) {
  if (tempC == null) return null;
  const outfit = getOutfitSuggestion(tempC, condition, windSpeed, hourlySlots);
  if (!outfit) return null;
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <View style={styles.headerRow}>
        <Text style={styles.emoji}>{outfit.emoji}</Text>
        <View style={styles.textCol}>
          <Text style={[styles.title, labelStyle, { color: t.textSecondary }]}>What to wear</Text>
          <Text style={[styles.label, { color: t.accent || '#fff', fontFamily: t.fontFamily }]}>{outfit.headline}</Text>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary }]}>Layers</Text>
        <View style={styles.pillRow}>{renderPills(outfit.layers, t)}</View>
      </View>
      <View style={styles.metaRow}>
        <View style={styles.metaCol}>
          <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary }]}>Footwear</Text>
          <Text style={[styles.metaText, { color: t.textPrimary, fontFamily: t.fontFamily }]}>{outfit.footwear}</Text>
        </View>
        {outfit.extras.length ? (
          <View style={styles.metaCol}>
            <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary }]}>Bring</Text>
            <Text style={[styles.metaText, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
              {outfit.extras.join(', ')}
            </Text>
          </View>
        ) : null}
      </View>
      <Text style={[styles.note, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{outfit.laterNote}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emoji: { fontSize: 30, marginRight: 12 },
  textCol: { flex: 1 },
  title: { fontSize: 12, marginBottom: 2 },
  label: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  section: { marginTop: 12 },
  sectionLabel: { fontSize: 11, marginBottom: 6 },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginRight: -8,
    marginBottom: -8,
  },
  pill: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  pillText: { fontSize: 12 },
  metaRow: {
    flexDirection: 'row',
    marginTop: 12,
  },
  metaCol: {
    flex: 1,
    paddingRight: 10,
  },
  metaText: { fontSize: 13, lineHeight: 18 },
  note: { fontSize: 12, lineHeight: 17, marginTop: 12 },
});
