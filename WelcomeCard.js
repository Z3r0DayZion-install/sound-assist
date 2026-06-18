import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getLabelStyle } from './themeStyles';

export default function WelcomeCard({
  theme,
  locationPermissionStatus,
  recentCities = [],
  onUseCurrentLocation,
  onOpenSearch,
  onSelectRecentCity,
}) {
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  const title =
    locationPermissionStatus === 'denied' ? 'Start with a city or try location again' : 'Start with your weather';
  const body =
    locationPermissionStatus === 'denied'
      ? 'Location is still off, so SkyFoundry can search anywhere you care about and try current location again when you want.'
      : 'Use your current location for local weather, or search for a city to plan the rest of the day.';
  const locationLabel = locationPermissionStatus === 'granted' ? 'Refresh current location' : 'Use my location';

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: t.cardBgStrong || t.cardBg,
          borderRadius: t.cardBorderRadius ?? t.borderRadius,
          borderWidth: t.borderWidth,
          borderColor: t.cardBorder,
        },
      ]}
    >
      <Text style={[styles.eyebrow, labelStyle, { color: t.accent || '#fff' }]}>Weather that plans your day</Text>
      <Text style={[styles.title, { color: t.textPrimary, fontFamily: t.fontFamily }]}>{title}</Text>
      <Text style={[styles.body, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{body}</Text>

      <TouchableOpacity
        style={[styles.primaryButton, { backgroundColor: t.accent || '#3b82f6', borderRadius: t.borderRadius }]}
        onPress={onUseCurrentLocation}
      >
        <Text style={[styles.primaryText, { color: t.onAccent || '#0f172a', fontFamily: t.fontFamily }]}>
          {locationLabel}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.secondaryButton,
          { borderColor: t.cardBorder, borderRadius: t.borderRadius, borderWidth: t.borderWidth ?? 1 },
        ]}
        onPress={onOpenSearch}
      >
        <Text style={[styles.secondaryText, labelStyle, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
          Search for a city
        </Text>
      </TouchableOpacity>

      {recentCities.length ? (
        <View style={styles.recentBlock}>
          <Text style={[styles.recentLabel, labelStyle, { color: t.textSecondary }]}>Recent cities</Text>
          <View style={styles.recentWrap}>
            {recentCities.map((city) => {
              const shortLabel = [city.name, city.state || city.country].filter(Boolean).join(', ');
              return (
                <TouchableOpacity
                  key={`${city.lat}:${city.lon}`}
                  style={[
                    styles.recentChip,
                    { borderColor: t.cardBorder, borderRadius: t.borderRadius, borderWidth: t.borderWidth ?? 1 },
                  ]}
                  onPress={() => onSelectRecentCity?.(city)}
                >
                  <Text style={[styles.recentText, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
                    {shortLabel}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 24,
    padding: 18,
  },
  eyebrow: { fontSize: 11, marginBottom: 8 },
  title: { fontSize: 24, fontWeight: '700', lineHeight: 30 },
  body: { fontSize: 14, lineHeight: 20, marginTop: 8 },
  primaryButton: {
    marginTop: 18,
    paddingVertical: 12,
    alignItems: 'center',
  },
  primaryText: { fontSize: 15, fontWeight: '700' },
  secondaryButton: {
    marginTop: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryText: { fontSize: 13, fontWeight: '600' },
  recentBlock: { marginTop: 18 },
  recentLabel: { fontSize: 11, marginBottom: 10 },
  recentWrap: { flexDirection: 'row', flexWrap: 'wrap' },
  recentChip: { paddingHorizontal: 12, paddingVertical: 9, marginRight: 8, marginBottom: 8 },
  recentText: { fontSize: 13, fontWeight: '600' },
});
