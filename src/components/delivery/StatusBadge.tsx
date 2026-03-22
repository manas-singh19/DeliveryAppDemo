/**
 * StatusBadge — Displays delivery status with color coding
 */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS, SPACING, BORDER_RADIUS } from '../../constants';
import { DeliveryStatus } from '../../types';

interface StatusBadgeProps {
  status: DeliveryStatus;
}

const STATUS_CONFIG: Record<DeliveryStatus, { label: string; color: string; bg: string }> = {
  pending: { label: 'Pending', color: COLORS.statusPending, bg: '#FEF3C7' },
  in_transit: { label: 'In Transit', color: COLORS.statusInTransit, bg: '#DBEAFE' },
  delivered: { label: 'Delivered', color: COLORS.statusDelivered, bg: '#D1FAE5' },
  failed: { label: 'Failed', color: COLORS.statusFailed, bg: '#FEE2E2' },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = STATUS_CONFIG[status];

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.color }]}>{config.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
  },
  text: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.semiBold,
    textTransform: 'uppercase',
  },
});

export default StatusBadge;
