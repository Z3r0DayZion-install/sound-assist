import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getDaySummary } from './daySummary';
import { getLabelStyle } from './themeStyles';

export default function DaySummaryCard({ current, todayForecast, hourlySlots, theme, unit = 'metric' }) {
  const summary = getDaySummary(current, todayForecast, hourlySlots, unit);
  if (!summary) return null;
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <Text style={[styles.title, labelStyle, { color: t.accent || '#fff' }]}>Today at a glance</Text>
      <Text style={[styles.summary, { color: t.textPrimary, fontFamily: t.fontFamily }]}>{summary}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 14,
  },
  title: { fontSize: 13, fontWeight: '700', marginBottom: 6 },
  summary: { fontSize: 14, lineHeight: 20 },
});
