import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WeatherIcon from './WeatherIcon';
import { formatDay } from './weatherHelpers';
import { displayTemp } from './unitConversion';
import { getLabelStyle } from './themeStyles';

export default function ForecastList({ days, theme, unit = 'metric', timezoneOffsetSeconds = 0 }) {
  if (!days || !days.length) return null;
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, labelStyle, { color: t.textPrimary, fontWeight: t.fontWeightHeavy }]}>
        5-Day Forecast
      </Text>
      {days.map((day) => (
        <View
          key={day.date}
          style={[
            styles.row,
            { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
          ]}
        >
          <Text style={[styles.day, labelStyle, { color: t.textPrimary }]}>
            {formatDay(day.timestamp, timezoneOffsetSeconds)}
          </Text>
          <WeatherIcon condition={day.weather.main} size={26} />
          <Text style={[styles.condition, labelStyle, { color: t.textSecondary }]}>
            {day.weather.description}
          </Text>
          <Text style={[styles.lowTemp, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
            {displayTemp(day.minTemp, unit)}°
          </Text>
          <Text style={[styles.highTemp, { color: t.accent || '#fff', fontFamily: t.fontFamily }]}>
            {displayTemp(day.maxTemp, unit)}°
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20, paddingHorizontal: 16, paddingBottom: 24 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  day: { width: 84, fontSize: 14, fontWeight: '500' },
  condition: { flex: 1, fontSize: 13, textTransform: 'capitalize', marginLeft: 8 },
  lowTemp: { fontSize: 14, width: 32, textAlign: 'right' },
  highTemp: { fontSize: 14, fontWeight: '700', width: 36, textAlign: 'right' },
});
