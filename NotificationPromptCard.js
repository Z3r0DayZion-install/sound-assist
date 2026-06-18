import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getLabelStyle } from './themeStyles';

export default function NotificationPromptCard({ theme, onEnable, onDismiss }) {
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: t.cardBg,
          borderRadius: t.borderRadius,
          borderWidth: t.borderWidth,
          borderColor: t.cardBorder,
        },
      ]}
    >
      <Text style={[styles.title, labelStyle, { color: t.textPrimary, fontWeight: t.fontWeightHeavy }]}>
        Keep weather on your lock screen
      </Text>
      <Text style={[styles.body, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
        Turn on the sticky weather bar when you want a quick temperature check without opening the app.
      </Text>
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.primaryButton, { backgroundColor: t.accent || '#3b82f6', borderRadius: t.borderRadius }]}
          onPress={onEnable}
        >
          <Text style={[styles.primaryText, { color: t.onAccent || '#0f172a', fontFamily: t.fontFamily }]}>
            Enable
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.secondaryButton,
            { borderColor: t.cardBorder, borderRadius: t.borderRadius, borderWidth: t.borderWidth ?? 1 },
          ]}
          onPress={onDismiss}
        >
          <Text style={[styles.secondaryText, labelStyle, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
            Not now
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginTop: 20,
    padding: 14,
  },
  title: { fontSize: 13, marginBottom: 6 },
  body: { fontSize: 13, lineHeight: 18 },
  actions: { flexDirection: 'row', marginTop: 14 },
  primaryButton: { flex: 1, alignItems: 'center', paddingVertical: 10 },
  primaryText: { fontSize: 14, fontWeight: '700' },
  secondaryButton: { flex: 1, alignItems: 'center', paddingVertical: 10, marginLeft: 8 },
  secondaryText: { fontSize: 12, fontWeight: '600' },
});
