import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import WeatherIcon from './WeatherIcon';
import RetroSun from './RetroSun';
import { formatTime } from './weatherHelpers';
import { displayTemp, displayWind, windUnitLabel } from './unitConversion';
import { getLabelStyle } from './themeStyles';

function BlinkingCursor({ color }) {
  const blink = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(blink, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(blink, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [blink]);

  return <Animated.Text style={{ color, opacity: blink, fontWeight: '700' }}> _</Animated.Text>;
}

export default function CurrentWeather({
  data,
  locationLabel,
  theme,
  unit = 'metric',
  timezoneOffsetSeconds = 0,
}) {
  const float = useRef(new Animated.Value(0)).current;
  const t = theme || {};

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -8,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [float]);

  if (!data) return null;
  const { main, weather, wind, name, sys } = data;
  const condition = weather[0];

  const labelTextStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: t.cardBgStrong,
          borderColor: t.cardBorder,
          borderWidth: t.borderWidth,
          borderRadius: t.cardBorderRadius,
        },
      ]}
    >
      <View style={styles.locationRow}>
        <Text style={[styles.location, labelTextStyle, { color: t.textPrimary, fontWeight: t.fontWeightHeavy }]}>
          {locationLabel || name}
        </Text>
        {t.decoration === 'cursor' ? <BlinkingCursor color={t.textPrimary} /> : null}
      </View>
      {t.decoration === 'masthead' ? (
        <View style={styles.masthead}>
          <View style={[styles.mastheadLine, { backgroundColor: t.cardBorder }]} />
          <View style={[styles.mastheadLine, { backgroundColor: t.cardBorder, marginTop: 2 }]} />
        </View>
      ) : null}
      {t.decoration === 'retroSun' ? <RetroSun lineColor={t.accent2} /> : null}
      <Animated.View style={{ transform: [{ translateY: float }] }}>
        <WeatherIcon condition={condition.main} size={100} />
      </Animated.View>
      <Text style={[styles.temp, { color: t.accent || '#fff', fontFamily: t.fontFamily }]}>
        {displayTemp(main.temp, unit)}°
      </Text>
      <Text style={[styles.description, labelTextStyle, { color: t.textSecondary }]}>
        {condition.description}
      </Text>
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={[styles.statLabel, labelTextStyle, { color: t.textSecondary }]}>Feels like</Text>
          <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
            {displayTemp(main.feels_like, unit)}°
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statLabel, labelTextStyle, { color: t.textSecondary }]}>Humidity</Text>
          <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
            {main.humidity}%
          </Text>
        </View>
        <View style={styles.statBox}>
          <Text style={[styles.statLabel, labelTextStyle, { color: t.textSecondary }]}>Wind</Text>
          <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
            {displayWind(wind.speed, unit)} {windUnitLabel(unit)}
          </Text>
        </View>
      </View>
      {sys?.sunrise && sys?.sunset ? (
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={[styles.statLabel, labelTextStyle, { color: t.textSecondary }]}>🌅 Sunrise</Text>
            <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
              {formatTime(sys.sunrise, timezoneOffsetSeconds)}
            </Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statLabel, labelTextStyle, { color: t.textSecondary }]}>🌇 Sunset</Text>
            <Text style={[styles.statValue, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
              {formatTime(sys.sunset, timezoneOffsetSeconds)}
            </Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 16,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center' },
  location: { fontSize: 20, fontWeight: '600', marginBottom: 4 },
  masthead: { width: '60%', marginBottom: 10 },
  mastheadLine: { height: 1.5, width: '100%' },
  temp: { fontSize: 72, fontWeight: '200', marginTop: 4 },
  description: { fontSize: 17, textTransform: 'capitalize', marginBottom: 16 },
  statsRow: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginTop: 12 },
  statBox: { alignItems: 'center', flex: 1 },
  statLabel: { fontSize: 11, marginBottom: 2 },
  statValue: { fontSize: 15, fontWeight: '600' },
});
