import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getDailyBrief } from './dailyBrief';
import { getLabelStyle } from './themeStyles';

export default function DailyBriefCard({
  current,
  todayForecast,
  hourlySlots,
  theme,
  unit = 'metric',
  timezoneOffsetSeconds = 0,
}) {
  const brief = getDailyBrief(current, todayForecast, hourlySlots, unit, timezoneOffsetSeconds);
  if (!brief) return null;

  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBgStrong, borderRadius: t.cardBorderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <Text style={[styles.kicker, labelStyle, { color: t.textSecondary }]}>Today feels like</Text>
      <Text style={[styles.headline, { color: t.textPrimary, fontFamily: t.fontFamily }]}>{brief.headline}</Text>
      <Text style={[styles.detail, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{brief.detail}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 16,
  },
  kicker: { fontSize: 12, marginBottom: 6 },
  headline: { fontSize: 20, lineHeight: 26, fontWeight: '700', marginBottom: 6 },
  detail: { fontSize: 13, lineHeight: 19 },
});
