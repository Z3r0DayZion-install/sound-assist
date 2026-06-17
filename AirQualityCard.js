import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getAqiInfo } from './airQuality';
import { getLabelStyle } from './themeStyles';

export default function AirQualityCard({ airQuality, theme }) {
  const point = airQuality?.list?.[0];
  if (!point) return null;
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  const { label, color } = getAqiInfo(point.main?.aqi);
  const c = point.components || {};

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <View style={styles.headerRow}>
        <Text style={[styles.title, labelStyle, { color: t.textSecondary }]}>Air Quality</Text>
        {/* Badge background is always one of airQuality.js's fixed bright semantic
            colors (good=green..very poor=red), never the theme accent — so its
            text stays a fixed dark color for contrast, regardless of skin. */}
        <View style={[styles.badge, { backgroundColor: color, borderRadius: Math.min(t.borderRadius ?? 10, 10) }]}>
          <Text style={styles.badgeText}>{label}</Text>
        </View>
      </View>
      <View style={styles.row}>
        <View style={styles.statBox}>
          <Text style={[styles.statLabel, labelStyle, { color: t.textSecondary }]}>PM2.5</Text>
          <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
            {Math.round(c.pm2_5 ?? 0)}
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statLabel, labelStyle, { color: t.textSecondary }]}>PM10</Text>
          <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
            {Math.round(c.pm10 ?? 0)}
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statLabel, labelStyle, { color: t.textSecondary }]}>O₃</Text>
          <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
            {Math.round(c.o3 ?? 0)}
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statLabel, labelStyle, { color: t.textSecondary }]}>NO₂</Text>
          <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
            {Math.round(c.no2 ?? 0)}
          </Text>
        </View>
      </View>
      <Text style={[styles.footnote, { color: t.textMuted, fontFamily: t.fontFamily }]}>
        µg/m³ · OpenWeatherMap air quality scale
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 14,
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { fontSize: 12 },
  badge: { paddingHorizontal: 10, paddingVertical: 3 },
  badgeText: { color: '#0f172a', fontSize: 12, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: { alignItems: 'center', flex: 1 },
  statLabel: { fontSize: 11, marginBottom: 2 },
  statValue: { fontSize: 15, fontWeight: '600' },
  footnote: { fontSize: 10, marginTop: 10, textAlign: 'center' },
});
