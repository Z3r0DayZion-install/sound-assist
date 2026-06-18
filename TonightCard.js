import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getTonightForecast } from './tonight';
import { getLabelStyle } from './themeStyles';

export default function TonightCard({ current, timelineSlots, theme, unit = 'metric', timezoneOffsetSeconds = 0 }) {
  const tonight = getTonightForecast(current, timelineSlots, unit, timezoneOffsetSeconds);
  if (!tonight) return null;

  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <Text style={[styles.kicker, labelStyle, { color: t.textSecondary }]}>Tonight</Text>
      <Text style={[styles.title, { color: t.textPrimary, fontFamily: t.fontFamily }]}>{tonight.title}</Text>
      <Text style={[styles.detail, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{tonight.detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 14,
  },
  kicker: { fontSize: 12, marginBottom: 4 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 6 },
  detail: { fontSize: 13, lineHeight: 18 },
});
