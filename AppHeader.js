import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { getLabelStyle } from './themeStyles';
import { BRAND } from './brand';

// Compact top bar: brand mark + current location on the left, search and
// settings icon buttons on the right. Replaces the old layout of three
// stacked control rows (search bar, theme swatches, unit toggle) that sat
// on screen permanently — those now live behind these two icons.
export default function AppHeader({
  locationLabel,
  theme,
  searchActive,
  canRefresh,
  refreshing,
  onToggleSearch,
  onRefresh,
  onOpenSettings,
}) {
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);
  const radius = t.borderRadius ?? 12;

  return (
    <View style={styles.row}>
      <View style={styles.brandBlock}>
        <Text style={[styles.brand, labelStyle, { color: t.accent, fontWeight: t.fontWeightHeavy }]}>
          {BRAND.appName}
        </Text>
        {locationLabel ? (
          <Text
            style={[styles.location, { color: t.textMuted, fontFamily: t.fontFamily }]}
            numberOfLines={1}
          >
            {locationLabel}
          </Text>
        ) : null}
      </View>
      <View style={styles.actions}>
        {canRefresh ? (
          <TouchableOpacity
            style={[
              styles.iconBtn,
              { borderColor: t.cardBorder, borderWidth: t.borderWidth ?? 1, borderRadius: radius },
              { backgroundColor: t.cardBg },
            ]}
            onPress={onRefresh}
            disabled={refreshing}
            accessibilityLabel="Refresh weather"
          >
            {refreshing ? (
              <ActivityIndicator size="small" color={t.accent} />
            ) : (
              <Text style={styles.icon}>↻</Text>
            )}
          </TouchableOpacity>
        ) : null}
        <TouchableOpacity
          style={[
            styles.iconBtn,
            { borderColor: t.cardBorder, borderWidth: t.borderWidth ?? 1, borderRadius: radius },
            {
              backgroundColor: searchActive ? t.cardBgStrong : t.cardBg,
              marginLeft: canRefresh ? 8 : 0,
            },
          ]}
          onPress={onToggleSearch}
          accessibilityLabel="Search for a city"
        >
          <Text style={styles.icon}>🔍</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.iconBtn,
            { borderColor: t.cardBorder, borderWidth: t.borderWidth ?? 1, borderRadius: radius, marginLeft: 8 },
            { backgroundColor: t.cardBg },
          ]}
          onPress={onOpenSettings}
          accessibilityLabel="Open settings"
        >
          <Text style={styles.icon}>⚙️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
  },
  brandBlock: { flexShrink: 1, paddingRight: 12 },
  brand: { fontSize: 20 },
  location: { fontSize: 12, marginTop: 2 },
  actions: { flexDirection: 'row' },
  iconBtn: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 16 },
});
