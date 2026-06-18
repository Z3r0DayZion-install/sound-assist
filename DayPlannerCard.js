import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getBestOutdoorWindow } from './dayPlanner';
import { formatHour } from './weatherHelpers';
import { getLabelStyle } from './themeStyles';

export default function DayPlannerCard({ hourlySlots, theme }) {
  const best = getBestOutdoorWindow(hourlySlots);
  if (!best) return null;
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <Text style={[styles.title, labelStyle, { color: t.textSecondary }]}>Best time to be outside today</Text>
      <Text style={[styles.time, { color: t.accent || '#fff', fontFamily: t.fontFamily }]}>
        {best.isNow ? 'Right now' : `Around ${formatHour(best.slot.timestamp, best.slot.timezoneOffsetSeconds)}`}
      </Text>
      <Text style={[styles.reason, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{best.reason}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 14,
  },
  title: { fontSize: 12, marginBottom: 4 },
  time: { fontSize: 18, fontWeight: '700' },
  reason: { fontSize: 12, marginTop: 4 },
});
