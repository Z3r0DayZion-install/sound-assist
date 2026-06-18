import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { formatDay } from './weatherHelpers';
import { displayTemp } from './unitConversion';
import { getLabelStyle } from './themeStyles';

const TRACK_HEIGHT = 110;

// Visual "prediction" trend: a vertical bar per day spanning its low->high range,
// scaled against the min/max across all forecast days. Bar geometry stays in raw
// Celsius (proportions are unit-independent); only the printed labels convert.
export default function TempChart({ days, theme, unit = 'metric', timezoneOffsetSeconds = 0 }) {
  if (!days || !days.length) return null;
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  const allTemps = days.flatMap((d) => [d.minTemp, d.maxTemp]);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const range = Math.max(globalMax - globalMin, 1);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, labelStyle, { color: t.textPrimary, fontWeight: t.fontWeightHeavy }]}>
        5-Day Trend
      </Text>
      <View style={styles.chart}>
        {days.map((day) => {
          const topOffset = ((globalMax - day.maxTemp) / range) * TRACK_HEIGHT;
          const barHeight = Math.max(((day.maxTemp - day.minTemp) / range) * TRACK_HEIGHT, 6);
          return (
            <View key={day.date} style={styles.column}>
              <Text style={[styles.highLabel, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
                {displayTemp(day.maxTemp, unit)}°
              </Text>
              <View style={styles.track}>
                <View
                  style={[
                    styles.bar,
                    { height: barHeight, top: topOffset, backgroundColor: t.accent || '#fb923c', borderRadius: t.borderRadius ? Math.min(t.borderRadius, 4) : 4 },
                  ]}
                />
              </View>
              <Text style={[styles.lowLabel, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
                {displayTemp(day.minTemp, unit)}°
              </Text>
              <Text style={[styles.dayLabel, labelStyle, { color: t.textSecondary }]}>
                {formatDay(day.timestamp, timezoneOffsetSeconds).split(',')[0]}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, marginTop: 20 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 14 },
  chart: { flexDirection: 'row', justifyContent: 'space-between' },
  column: { alignItems: 'center', flex: 1 },
  highLabel: { fontSize: 12, marginBottom: 6, fontWeight: '600' },
  track: { height: TRACK_HEIGHT, width: 8 },
  bar: {
    position: 'absolute',
    width: 8,
  },
  lowLabel: { fontSize: 11, marginTop: 6 },
  dayLabel: { fontSize: 11, marginTop: 8 },
});
