import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getLabelStyle } from './themeStyles';

export default function UnitsToggle({ unit, onChange, theme }) {
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: t.cardBg, borderRadius: t.borderRadius, borderWidth: t.borderWidth, borderColor: t.cardBorder },
      ]}
    >
      <TouchableOpacity
        style={[styles.pill, { borderRadius: Math.max((t.borderRadius || 12) - 2, 0) }, unit === 'metric' && { backgroundColor: t.accent || '#3b82f6' }]}
        onPress={() => onChange('metric')}
      >
        <Text
          style={[
            styles.text,
            labelStyle,
            { color: t.textSecondary },
            unit === 'metric' && { color: t.onAccent || '#0f172a' },
          ]}
        >
          °C
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.pill, { borderRadius: Math.max((t.borderRadius || 12) - 2, 0) }, unit === 'imperial' && { backgroundColor: t.accent || '#3b82f6' }]}
        onPress={() => onChange('imperial')}
      >
        <Text
          style={[
            styles.text,
            labelStyle,
            { color: t.textSecondary },
            unit === 'imperial' && { color: t.onAccent || '#0f172a' },
          ]}
        >
          °F
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    padding: 3,
  },
  pill: { paddingHorizontal: 16, paddingVertical: 6 },
  text: { fontSize: 13, fontWeight: '700' },
});
