import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { THEME_LIST } from './uiThemes';

// 2x2 grid of theme cards inside the settings sheet — tap one to re-skin the
// whole app (Classic stays weather-reactive; the others are fixed nostalgic
// palettes). Kept visually neutral (not run through the active skin's
// uppercase/letterSpacing treatment) so the picker itself stays easy to read
// no matter which skin is currently active.
export default function ThemePicker({ activeId, onChange, theme }) {
  const t = theme || {};
  const borderColor = t.cardBorder || 'rgba(255,255,255,0.15)';
  const labelColor = t.textSecondary || '#94a3b8';
  const mutedColor = t.textMuted || '#64748b';
  const cardBg = t.cardBgStrong || t.cardBg || 'rgba(255,255,255,0.04)';

  return (
    <View style={styles.grid}>
      {THEME_LIST.map((item) => {
        const active = item.id === activeId;
        return (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.card,
              { borderColor, backgroundColor: cardBg },
              active && { borderColor: item.swatch, borderWidth: 2 },
            ]}
            onPress={() => onChange(item.id)}
          >
            <View style={styles.swatchRow}>
              {(item.swatches || [item.swatch]).map((color) => (
                <View key={`${item.id}-${color}`} style={[styles.swatch, { backgroundColor: color }]} />
              ))}
              {active ? <Text style={styles.check}>Selected</Text> : null}
            </View>
            <Text
              style={[
                styles.label,
                { color: active ? item.swatch : labelColor, fontWeight: active ? '700' : '600' },
              ]}
            >
              {item.name}
            </Text>
            <Text style={[styles.description, { color: active ? labelColor : mutedColor }]}>
              {item.description}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginBottom: 10,
    minHeight: 116,
  },
  swatchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    minHeight: 18,
  },
  swatch: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 6,
  },
  check: { color: '#fff', fontWeight: '700', fontSize: 10, marginLeft: 'auto' },
  label: { fontSize: 13, marginBottom: 4 },
  description: { fontSize: 11, lineHeight: 15 },
});
