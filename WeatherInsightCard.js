import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getConditionInsight } from './conditionInsights';
import { getLabelStyle } from './themeStyles';

export default function WeatherInsightCard({ current, hourlySlots, theme }) {
  const insight = getConditionInsight(current, hourlySlots);
  if (!insight) return null;

  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <Text style={[styles.kicker, labelStyle, { color: t.accent || '#fff' }]}>Why this weather feels like this</Text>
      <Text style={[styles.title, { color: t.textPrimary, fontFamily: t.fontFamily }]}>{insight.title}</Text>
      <Text style={[styles.fact, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{insight.fact}</Text>
      <Text style={[styles.meaning, { color: t.textPrimary, fontFamily: t.fontFamily }]}>{insight.meaning}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 14,
  },
  kicker: { fontSize: 12, fontWeight: '700', marginBottom: 6 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  fact: { fontSize: 13, lineHeight: 18, marginBottom: 8 },
  meaning: { fontSize: 13, lineHeight: 18 },
});
