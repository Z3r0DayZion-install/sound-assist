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

  return (
    <View style={styles.grid}>
      {THEME_LIST.map((item) => {
        const active = item.id === activeId;
        return (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.card,
              { borderColor, backgroundColor: t.cardBg },
              active && { borderColor: item.swatch, borderWidth: 2 },
            ]}
            onPress={() => onChange(item.id)}
          >
            <View style={[styles.swatch, { backgroundColor: item.swatch }]}>
              {active ? <Text style={styles.check}>✓</Text> : null}
            </View>
            <Text
              style={[
                styles.label,
                { color: active ? item.swatch : labelColor, fontWeight: active ? '700' : '600' },
              ]}
            >
              {item.name}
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
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 10,
  },
  swatch: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  check: { color: '#fff', fontWeight: '800', fontSize: 14 },
  label: { fontSize: 12 },
});
