import React, { useEffect, useMemo, useRef } from 'react';
import { View, Animated, Easing, StyleSheet, Dimensions } from 'react-native';

// Pure-CSS-style ambient motion behind the content — falling rain/snow, drifting clouds,
// or a pulsing sun glow depending on current condition. Built entirely on RN's built-in
// Animated API (no new dependency), in the same spirit as the floating weather icon.
const { width: SCREEN_W, height: SCREEN_H } = Dimensions.get('window');

function FallingParticle({ index, total, glyph, color }) {
  const anim = useRef(new Animated.Value(0)).current;
  const left = useMemo(() => (index / total) * SCREEN_W + (Math.random() * 24 - 12), [index, total]);
  const duration = useMemo(() => 2600 + Math.random() * 2200, []);
  const delay = useMemo(() => Math.random() * 2500, []);
  const size = useMemo(() => 10 + Math.random() * 10, []);

  useEffect(() => {
    let loop;
    const timer = setTimeout(() => {
      loop = Animated.loop(
        Animated.timing(anim, { toValue: 1, duration, easing: Easing.linear, useNativeDriver: true })
      );
      loop.start();
    }, delay);
    return () => {
      clearTimeout(timer);
      if (loop) loop.stop();
    };
  }, [anim, duration, delay]);

  const translateY = anim.interpolate({ inputRange: [0, 1], outputRange: [-30, SCREEN_H + 30] });
  const translateX = anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 8, 0] });

  return (
    <Animated.Text
      style={[
        styles.particle,
        { left, fontSize: size, color, transform: [{ translateY }, { translateX }] },
      ]}
    >
      {glyph}
    </Animated.Text>
  );
}

function DriftingCloud({ index }) {
  const anim = useRef(new Animated.Value(0)).current;
  const top = useMemo(() => 40 + index * 70 + Math.random() * 30, [index]);
  const duration = useMemo(() => 18000 + Math.random() * 8000, []);
  const size = useMemo(() => 30 + Math.random() * 18, []);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, { toValue: 1, duration, easing: Easing.linear, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [anim, duration]);

  const translateX = anim.interpolate({ inputRange: [0, 1], outputRange: [-80, SCREEN_W + 80] });

  return (
    <Animated.Text style={[styles.cloud, { top, fontSize: size, transform: [{ translateX }] }]}>
      ☁️
    </Animated.Text>
  );
}

function SunGlow() {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.15] });
  const opacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.15, 0.3] });

  return <Animated.View style={[styles.sunGlow, { transform: [{ scale }], opacity }]} />;
}

const RAIN_COUNT = 14;
const SNOW_COUNT = 16;
const CLOUD_COUNT = 3;

export default function WeatherAmbient({ condition }) {
  if (!condition) return null;

  const isRainy = condition === 'Rain' || condition === 'Drizzle' || condition === 'Thunderstorm';
  const isCloudy = condition === 'Clouds' || condition === 'Mist' || condition === 'Fog' || condition === 'Haze';

  return (
    <View style={styles.container} pointerEvents="none">
      {isRainy &&
        Array.from({ length: RAIN_COUNT }).map((_, i) => (
          <FallingParticle key={`r${i}`} index={i} total={RAIN_COUNT} glyph="╲" color="#7dd3fc" />
        ))}
      {condition === 'Snow' &&
        Array.from({ length: SNOW_COUNT }).map((_, i) => (
          <FallingParticle key={`s${i}`} index={i} total={SNOW_COUNT} glyph="❄" color="#ffffff" />
        ))}
      {isCloudy && Array.from({ length: CLOUD_COUNT }).map((_, i) => <DriftingCloud key={`c${i}`} index={i} />)}
      {condition === 'Clear' && <SunGlow />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: SCREEN_W,
    height: SCREEN_H,
    overflow: 'hidden',
  },
  particle: { position: 'absolute', opacity: 0.55 },
  cloud: { position: 'absolute', opacity: 0.22 },
  sunGlow: {
    position: 'absolute',
    top: 60,
    left: SCREEN_W / 2 - 90,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#fbbf24',
  },
});
