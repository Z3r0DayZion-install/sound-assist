import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WeatherIcon from './WeatherIcon';
import { getDayTimeline } from './dayTimeline';
import { displayTemp } from './unitConversion';
import { getLabelStyle } from './themeStyles';

export default function DayTimelineCard({ hourlySlots, theme, unit = 'metric' }) {
  const segments = getDayTimeline(hourlySlots);
  if (!segments.length) return null;
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <Text style={[styles.title, labelStyle, { color: t.textSecondary }]}>Throughout the day</Text>
      {segments.map((seg) => (
        <View key={seg.label} style={styles.row}>
          <Text style={[styles.label, labelStyle, { color: t.textPrimary }]}>{seg.label}</Text>
          <WeatherIcon condition={seg.condition} size={20} />
          <Text style={[styles.temp, { color: t.accent || '#fff', fontFamily: t.fontFamily }]}>
            {displayTemp(seg.avgTemp, unit)}°
          </Text>
          <Text style={[styles.suggestion, { color: t.textSecondary, fontFamily: t.fontFamily }]} numberOfLines={2}>
            {seg.suggestion}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 14,
  },
  title: { fontSize: 12, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  label: { fontSize: 13, fontWeight: '600', width: 68 },
  temp: { fontSize: 13, fontWeight: '600', width: 38, marginLeft: 6 },
  suggestion: { fontSize: 12, flex: 1, marginLeft: 8 },
});
