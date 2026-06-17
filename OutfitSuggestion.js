import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getOutfitSuggestion } from './weatherOutfit';
import { getLabelStyle } from './themeStyles';

export default function OutfitSuggestion({ tempC, condition, windSpeed, theme }) {
  if (tempC == null) return null;
  const outfit = getOutfitSuggestion(tempC, condition, windSpeed);
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <Text style={styles.emoji}>{outfit.emoji}</Text>
      <View style={styles.textCol}>
        <Text style={[styles.title, labelStyle, { color: t.textSecondary }]}>What to wear</Text>
        <Text style={[styles.label, { color: t.accent || '#fff', fontFamily: t.fontFamily }]}>{outfit.label}</Text>
        {outfit.note ? (
          <Text style={[styles.note, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{outfit.note}</Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginHorizontal: 16,
    padding: 14,
  },
  emoji: { fontSize: 30, marginRight: 12 },
  textCol: { flex: 1 },
  title: { fontSize: 12, marginBottom: 2 },
  label: { fontSize: 15, fontWeight: '600' },
  note: { fontSize: 12, marginTop: 2 },
});
