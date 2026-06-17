import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

// Last-resort safety net: if anything in the component tree throws during
// render, this shows a plain "something broke" screen with a retry button
// instead of a blank crash screen. Deliberately self-contained (fixed colors,
// no theme prop) since the crash itself could be inside the code that
// computes the active theme.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('SkyFoundry crashed:', error, info && info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    return (
      <View style={styles.container}>
        <Text style={styles.emoji}>⛈️</Text>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>
          SkyFoundry hit an unexpected error. Your saved location, units, and theme are
          untouched — try again below.
        </Text>
        <TouchableOpacity style={styles.button} onPress={this.handleRetry}>
          <Text style={styles.buttonText}>Try again</Text>
        </TouchableOpacity>
        <Text style={styles.brandFooter}>A Proof Foundry product</Text>
      </View>
    );
  }
}

// Fixed Proof Foundry palette here (no theme prop) — this screen has to render
// even if the theme engine itself is what threw, so it can't depend on tokens.
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F14', // Foundry Black
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emoji: { fontSize: 48, marginBottom: 12 },
  title: { color: '#F4F7F8', fontSize: 18, fontWeight: '700', marginBottom: 8 }, // Receipt White
  message: { color: '#9AA7B2', fontSize: 14, textAlign: 'center', lineHeight: 20, marginBottom: 20 },
  button: { backgroundColor: '#00D1B2', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 }, // Proof Teal
  buttonText: { color: '#0B0F14', fontWeight: '700', fontSize: 15 },
  brandFooter: { color: '#5C6975', fontSize: 11, marginTop: 24, letterSpacing: 0.4 },
});
