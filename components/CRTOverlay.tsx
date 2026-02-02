import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function CRTOverlay() {
  return (
    <View style={styles.container} pointerEvents="none">
      <LinearGradient
        colors={['rgba(18, 16, 16, 0)', 'rgba(0, 0, 0, 0.25)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />
      <LinearGradient
        colors={['rgba(255, 0, 0, 0.03)', 'rgba(0, 255, 0, 0.01)', 'rgba(0, 0, 255, 0.03)']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      />
      {/* Simple scanline simulation */}
      <View style={styles.scanlines} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 50,
    opacity: 0.3,
  },
  scanlines: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    // Detailed scanlines are hard without an image asset in RN,
    // keeping it subtle with gradients for now.
  }
});
