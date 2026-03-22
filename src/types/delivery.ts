/**
 * Delivery-related type definitions
 */

export type DeliveryStatus = 'pending' | 'in_transit' | 'delivered' | 'failed';

export interface Location {
  latitude: number;
  longitude: number;
  address: string;
}

export interface Delivery {
  id: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  address: string;
  location: Location;
  status: DeliveryStatus;
  assignedDriverId: string;
  createdAt: Date;
  updatedAt: Date;
  deliveredAt?: Date;
  notes?: string;
}

export interface RouteStop {
  delivery: Delivery;
  estimatedTime: number;     // in minutes
  distance: number;          // in km
  order: number;             // position in optimised route
}
