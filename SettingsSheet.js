import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Pressable, ScrollView } from 'react-native';
import ThemePicker from './ThemePicker';
import UnitsToggle from './UnitsToggle';
import { getLabelStyle } from './themeStyles';
import { BRAND } from './brand';

// Bottom sheet housing the two app-wide preferences (skin + units) that used
// to live in their own permanent rows on the main screen. Tapping the gear
// icon in AppHeader opens this; tapping the backdrop or Close dismisses it.
export default function SettingsSheet({
  visible,
  onClose,
  theme,
  uiThemeId,
  onThemeChange,
  unit,
  onUnitChange,
  locationPermissionStatus,
  onUseCurrentLocation,
  notificationEnabled,
  onEnableNotification,
  showNotificationControls = true,
}) {
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);
  const locationCopy =
    locationPermissionStatus === 'granted'
      ? 'Current location is available whenever you want to refresh local weather.'
      : 'Local weather stays off until you allow location access.';
  const notificationCopy = notificationEnabled
    ? 'Sticky weather notifications are enabled.'
    : 'Turn it on when you want the current temperature in your notification shade.';

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View
        style={[
          styles.sheet,
          {
            backgroundColor: t.bg,
            borderColor: t.cardBorder,
            borderTopLeftRadius: t.cardBorderRadius ?? 20,
            borderTopRightRadius: t.cardBorderRadius ?? 20,
          },
        ]}
      >
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.handleRow}>
            <Text style={[styles.title, labelStyle, { color: t.textPrimary, fontWeight: t.fontWeightHeavy }]}>
              Settings
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeBtn, { borderColor: t.cardBorder, borderRadius: t.borderRadius ?? 10 }]}
            >
              <Text style={{ color: t.textSecondary, fontSize: 13, fontFamily: t.fontFamily }}>Close</Text>
            </TouchableOpacity>
          </View>

          <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary }]}>Appearance</Text>
          <ThemePicker activeId={uiThemeId} onChange={onThemeChange} theme={theme} />

          <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary, marginTop: 18 }]}>Units</Text>
          <UnitsToggle unit={unit} onChange={onUnitChange} theme={theme} />

          <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary, marginTop: 18 }]}>Location</Text>
          <View
            style={[
              styles.settingCard,
              { borderColor: t.cardBorder, borderRadius: t.borderRadius ?? 10, borderWidth: t.borderWidth ?? 1 },
            ]}
          >
            <Text style={[styles.settingBody, { color: t.textSecondary, fontFamily: t.fontFamily }]}>{locationCopy}</Text>
            <TouchableOpacity
              onPress={onUseCurrentLocation}
              style={[styles.inlineButton, { backgroundColor: t.accent || '#3b82f6', borderRadius: t.borderRadius ?? 10 }]}
            >
              <Text style={[styles.inlineButtonText, { color: t.onAccent || '#0f172a', fontFamily: t.fontFamily }]}>
                {locationPermissionStatus === 'granted' ? 'Refresh current location' : 'Use current location'}
              </Text>
            </TouchableOpacity>
          </View>

          {showNotificationControls ? (
            <>
              <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary, marginTop: 18 }]}>
                Weather bar
              </Text>
              <View
                style={[
                  styles.settingCard,
                  { borderColor: t.cardBorder, borderRadius: t.borderRadius ?? 10, borderWidth: t.borderWidth ?? 1 },
                ]}
              >
                <Text style={[styles.settingBody, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
                  {notificationCopy}
                </Text>
                {!notificationEnabled ? (
                  <TouchableOpacity
                    onPress={onEnableNotification}
                    style={[styles.inlineButton, { backgroundColor: t.accent || '#3b82f6', borderRadius: t.borderRadius ?? 10 }]}
                  >
                    <Text style={[styles.inlineButtonText, { color: t.onAccent || '#0f172a', fontFamily: t.fontFamily }]}>
                      Enable weather bar
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            </>
          ) : null}

          <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary, marginTop: 18 }]}>About</Text>
          <View style={styles.about}>
            <Text style={[styles.aboutName, { color: t.textPrimary, fontWeight: t.fontWeightHeavy }]}>
              {BRAND.appName}
            </Text>
            <Text style={[styles.aboutParent, { color: t.accent, fontFamily: t.fontFamily }]}>
              {BRAND.parentLine}
            </Text>
            <Text style={[styles.aboutTagline, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
              {BRAND.tagline}
            </Text>
            <Text style={[styles.aboutMeta, { color: t.textMuted, fontFamily: t.fontFamily }]}>
              v{BRAND.version} · {BRAND.forgedBy}
            </Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 36,
    maxHeight: '92%',
  },
  scrollContent: { paddingBottom: 18 },
  handleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: { fontSize: 17 },
  closeBtn: { paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1 },
  sectionLabel: { fontSize: 11, marginBottom: 10 },
  settingCard: { padding: 12 },
  settingBody: { fontSize: 13, lineHeight: 18 },
  inlineButton: { alignSelf: 'flex-start', marginTop: 12, paddingHorizontal: 12, paddingVertical: 9 },
  inlineButtonText: { fontSize: 13, fontWeight: '700' },
  about: { marginTop: 2 },
  aboutName: { fontSize: 16, marginBottom: 2 },
  aboutParent: { fontSize: 12, marginBottom: 6 },
  aboutTagline: { fontSize: 13, marginBottom: 8 },
  aboutMeta: { fontSize: 11, letterSpacing: 0.3 },
});
