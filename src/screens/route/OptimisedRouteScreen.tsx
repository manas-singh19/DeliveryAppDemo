/**
 * OptimisedRouteScreen — Map view with optimised delivery route
 * Shows pending stops, driver location, and optimal ordering
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../constants';

const OptimisedRouteScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Optimised Route</Text>
      {/* TODO: Map view + ordered stop list + mark delivered */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: FONTS.sizes.heading,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    padding: SPACING.lg,
  },
});

export default OptimisedRouteScreen;
