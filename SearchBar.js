import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function SearchBar({ onSearch, theme }) {
  const [query, setQuery] = useState('');
  const t = theme || {};

  const handleSubmit = () => {
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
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
        onChangeText={setQuery}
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
      >
        <Text style={[styles.buttonText, { color: t.onAccent || '#0f172a', fontFamily: t.fontFamily }]}>Go</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 16 },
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
  },
  buttonText: { fontWeight: '700', fontSize: 16 },
});
