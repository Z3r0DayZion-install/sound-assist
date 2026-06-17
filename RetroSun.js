import React from 'react';
import { View, StyleSheet } from 'react-native';

// The classic synthwave/"retro weather report" sun: a clipped semicircle built
// from plain stacked Views (solid bands + transparent gaps) — no images, no
// gradient library, just StyleSheet. Sits behind the temp on the 80s skin.
const BANDS = [
  { height: 16, color: '#ffd23f' },
  { height: 4, color: 'transparent' },
  { height: 12, color: '#ff9e2c' },
  { height: 4, color: 'transparent' },
  { height: 10, color: '#ff5fa2' },
  { height: 4, color: 'transparent' },
  { height: 10, color: '#ff2d95' },
  { height: 10, color: 'transparent' },
];

export default function RetroSun({ lineColor }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.sun}>
        {BANDS.map((b, i) => (
          <View key={i} style={{ height: b.height, backgroundColor: b.color }} />
        ))}
      </View>
      <View style={[styles.horizon, { backgroundColor: lineColor || '#00f0ff' }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', marginBottom: 4 },
  sun: {
    width: 150,
    height: 75,
    borderTopLeftRadius: 75,
    borderTopRightRadius: 75,
    overflow: 'hidden',
  },
  horizon: { width: 170, height: 2, marginTop: 6, opacity: 0.8 },
});
