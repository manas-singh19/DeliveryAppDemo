/**
 * useDeliveries hook — Manages delivery data from Firestore
 */
import { useState, useEffect } from 'react';
import { Delivery } from '../types';

export const useDeliveries = (driverId: string) => {
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!driverId) {return;}
    // TODO: Subscribe to Firestore deliveries for this driver
    // const unsubscribe = deliveryService.subscribeToDeliveries(driverId, setDeliveries);
    // return unsubscribe;
    setIsLoading(false);
  }, [driverId]);

  const markDelivered = async (deliveryId: string) => {
    // TODO: Update status in Firestore
  };

  return { deliveries, isLoading, error, markDelivered };
};
