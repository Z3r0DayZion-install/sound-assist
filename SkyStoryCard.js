import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getSkyStory } from './skyStory';
import { getLabelStyle } from './themeStyles';

export default function SkyStoryCard({ current, theme, timezoneOffsetSeconds = 0 }) {
  const story = getSkyStory(current, timezoneOffsetSeconds);
  if (!story) return null;

  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: t.cardBgStrong,
          borderRadius: t.cardBorderRadius || t.borderRadius,
          borderWidth: t.borderWidth,
          borderColor: t.cardBorder,
        },
      ]}
    >
      <Text style={[styles.badge, labelStyle, { color: t.accent || '#fff' }]}>{story.badge}</Text>
      <Text style={[styles.title, { color: t.textPrimary, fontFamily: t.fontFamily }]}>{story.title}</Text>
      <Text style={[styles.body, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{story.body}</Text>
      <Text style={[styles.footer, { color: t.textMuted || t.textSecondary, fontFamily: t.fontFamily }]}>
        {story.footer}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    marginHorizontal: 16,
    padding: 16,
  },
  badge: {
    fontSize: 11,
    marginBottom: 8,
    fontWeight: '700',
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  body: {
    fontSize: 13,
    lineHeight: 19,
  },
  footer: {
    fontSize: 11,
    lineHeight: 16,
    marginTop: 10,
  },
});
