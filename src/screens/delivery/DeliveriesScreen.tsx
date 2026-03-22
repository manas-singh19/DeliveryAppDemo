/**
 * DeliveriesScreen — List of deliveries assigned to the driver
 * Shows order ID, customer name, address, and current status
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING } from '../../constants';

const DeliveriesScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Deliveries</Text>
      {/* TODO: Implement delivery list from Firestore + "Optimise Route" button */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONTS.sizes.heading,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.lg,
  },
});

export default DeliveriesScreen;
