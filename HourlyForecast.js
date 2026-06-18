import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import WeatherIcon from './WeatherIcon';
import { formatHour } from './weatherHelpers';
import { displayTemp } from './unitConversion';
import { getLabelStyle } from './themeStyles';

export default function HourlyForecast({ hours, theme, unit = 'metric' }) {
  if (!hours || !hours.length) return null;
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, labelStyle, { color: t.textPrimary, fontWeight: t.fontWeightHeavy }]}>
        Hourly
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {hours.map((hour, i) => (
          <View key={hour.timestamp} style={styles.slot}>
            <Text style={[styles.time, labelStyle, { color: t.textSecondary }]}>
              {i === 0 ? 'Now' : formatHour(hour.timestamp, hour.timezoneOffsetSeconds)}
            </Text>
            <WeatherIcon condition={hour.weather.main} size={26} />
            <Text style={[styles.temp, { color: t.accent || '#fff', fontFamily: t.fontFamily }]}>
              {displayTemp(hour.temp, unit)}°
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 20, paddingLeft: 16 },
  title: { fontSize: 16, fontWeight: '600', marginBottom: 10 },
  row: { paddingRight: 16 },
  slot: { alignItems: 'center', marginRight: 18, minWidth: 40 },
  time: { fontSize: 12, marginBottom: 6 },
  temp: { fontSize: 14, fontWeight: '600', marginTop: 6 },
});
