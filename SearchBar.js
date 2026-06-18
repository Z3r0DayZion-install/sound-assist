import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { getLabelStyle } from './themeStyles';

export default function SearchBar({
  onSearch,
  onQueryChange,
  onSelectResult,
  onSelectRecentCity,
  results = [],
  recentCities = [],
  searching = false,
  helperText = '',
  theme,
}) {
  const [query, setQuery] = useState('');
  const t = theme || {};
  const labelStyle = getLabelStyle(theme);

  const handleSubmit = () => {
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const showRecentCities = !query.trim() && !results.length && recentCities.length;

  return (
    <View style={styles.wrap}>
      <View style={styles.container}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: t.cardBg,
              color: t.textPrimary,
              borderRadius: t.borderRadius,
              borderWidth: t.borderWidth,
              borderColor: t.cardBorder,
              fontFamily: t.fontFamily,
            },
          ]}
          placeholder="Search city..."
          placeholderTextColor={t.textMuted || '#9aa5b1'}
          value={query}
          onChangeText={(value) => {
            setQuery(value);
            onQueryChange?.(value);
          }}
          onSubmitEditing={handleSubmit}
          returnKeyType="search"
          autoFocus
        />
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: t.accent || '#3b82f6', borderRadius: t.borderRadius },
          ]}
          onPress={handleSubmit}
          disabled={searching}
        >
          {searching ? (
            <ActivityIndicator size="small" color={t.onAccent || '#0f172a'} />
          ) : (
            <Text style={[styles.buttonText, { color: t.onAccent || '#0f172a', fontFamily: t.fontFamily }]}>Go</Text>
          )}
        </TouchableOpacity>
      </View>

      {helperText ? (
        <Text style={[styles.helperText, labelStyle, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
          {helperText}
        </Text>
      ) : null}

      {results.length ? (
        <View
          style={[
            styles.resultsCard,
            {
              backgroundColor: t.cardBgStrong || t.cardBg,
              borderRadius: t.borderRadius,
              borderWidth: t.borderWidth,
              borderColor: t.cardBorder,
            },
          ]}
        >
          {results.map((result) => {
            const label = [result.name, result.state, result.country].filter(Boolean).join(', ');
            return (
              <TouchableOpacity
                key={`${result.lat}:${result.lon}`}
                style={styles.resultRow}
                onPress={() => onSelectResult?.(result)}
              >
                <Text style={[styles.resultTitle, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
                  {result.name}
                </Text>
                <Text style={[styles.resultMeta, labelStyle, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}

      {showRecentCities ? (
        <View
          style={[
            styles.resultsCard,
            {
              backgroundColor: t.cardBgStrong || t.cardBg,
              borderRadius: t.borderRadius,
              borderWidth: t.borderWidth,
              borderColor: t.cardBorder,
            },
          ]}
        >
          <Text style={[styles.sectionLabel, labelStyle, { color: t.textSecondary }]}>Recent cities</Text>
          {recentCities.map((city) => {
            const label = [city.name, city.state, city.country].filter(Boolean).join(', ');
            return (
              <TouchableOpacity
                key={`${city.lat}:${city.lon}`}
                style={styles.resultRow}
                onPress={() => onSelectRecentCity?.(city)}
              >
                <Text style={[styles.resultTitle, { color: t.textPrimary, fontFamily: t.fontFamily }]}>
                  {city.name}
                </Text>
                <Text style={[styles.resultMeta, labelStyle, { color: t.textSecondary, fontFamily: t.fontFamily }]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: 16, marginTop: 16 },
  container: { flexDirection: 'row' },
  input: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  button: {
    marginLeft: 8,
    paddingHorizontal: 20,
    justifyContent: 'center',
    minWidth: 68,
    alignItems: 'center',
  },
  buttonText: { fontWeight: '700', fontSize: 16 },
  helperText: { fontSize: 12, marginTop: 10, marginLeft: 2 },
  resultsCard: { marginTop: 10, overflow: 'hidden' },
  sectionLabel: { fontSize: 11, paddingHorizontal: 14, paddingTop: 12, paddingBottom: 2 },
  resultRow: { paddingHorizontal: 14, paddingVertical: 12 },
  resultTitle: { fontSize: 15, fontWeight: '600' },
  resultMeta: { fontSize: 12, marginTop: 2 },
});
