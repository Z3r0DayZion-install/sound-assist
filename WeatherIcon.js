import React from 'react';
import { Text } from 'react-native';

const ICONS = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Fog: '🌫️',
  Haze: '🌫️',
  Smoke: '🌫️',
  Dust: '🌫️',
  Sand: '🌫️',
  Ash: '🌫️',
  Squall: '💨',
  Tornado: '🌪️',
};

export default function WeatherIcon({ condition, size = 48 }) {
  const emoji = ICONS[condition] || '🌡️';
  return <Text style={{ fontSize: size }}>{emoji}</Text>;
}
