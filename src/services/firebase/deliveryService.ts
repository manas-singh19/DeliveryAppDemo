/**
 * Delivery service — wraps Firestore operations for deliveries
 */
import { Delivery } from '../../types';

// TODO: Implement after installing @react-native-firebase/firestore

export const deliveryService = {
  /**
   * Get all deliveries assigned to a driver
   */
  getDriverDeliveries: async (driverId: string): Promise<Delivery[]> => {
    // TODO: firestore().collection('deliveries').where('assignedDriverId', '==', driverId).get()
    return [];
  },

  /**
   * Subscribe to real-time delivery updates for a driver
   */
  subscribeToDeliveries: (driverId: string, callback: (deliveries: Delivery[]) => void) => {
    // TODO: firestore().collection('deliveries').where('assignedDriverId', '==', driverId).onSnapshot()
    return () => {}; // unsubscribe function
  },

  /**
   * Update delivery status
   */
  updateDeliveryStatus: async (deliveryId: string, status: Delivery['status']) => {
    // TODO: firestore().collection('deliveries').doc(deliveryId).update({ status, updatedAt: new Date() })
  },
};
