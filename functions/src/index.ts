/**
 * Firebase Cloud Function — Send push notification on new delivery
 *
 * Triggers when a new document is created in the 'deliveries' collection.
 * Looks up the assigned driver's FCM token and sends a push notification.
 */
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

admin.initializeApp();

const db = admin.firestore();

export const onNewDeliveryCreated = functions.firestore
  .document('deliveries/{deliveryId}')
  .onCreate(async (snapshot, context) => {
    const deliveryData = snapshot.data();
    const deliveryId = context.params.deliveryId;

    if (!deliveryData) {
      console.log('No delivery data found');
      return null;
    }

    const driverId = deliveryData.assignedDriverId;
    if (!driverId) {
      console.log('No driver assigned to delivery:', deliveryId);
      return null;
    }

    try {
      // Look up the driver's FCM token from the 'users' collection
      const driverDoc = await db.collection('users').doc(driverId).get();

      if (!driverDoc.exists) {
        console.log('Driver document not found:', driverId);
        return null;
      }

      const driverData = driverDoc.data();
      const fcmToken = driverData?.fcmToken;

      if (!fcmToken) {
        console.log('No FCM token found for driver:', driverId);
        return null;
      }

      // Build the notification payload
      const message: admin.messaging.Message = {
        token: fcmToken,
        notification: {
          title: '📦 New Delivery Assigned!',
          body: `Order #${deliveryData.orderId} for ${deliveryData.customerName} at ${deliveryData.address}`,
        },
        data: {
          deliveryId: deliveryId,
          orderId: deliveryData.orderId || '',
          screen: 'Deliveries',
        },
        android: {
          priority: 'high',
          notification: {
            channelId: 'delivery_notifications',
            priority: 'high',
            sound: 'default',
          },
        },
        apns: {
          payload: {
            aps: {
              alert: {
                title: '📦 New Delivery Assigned!',
                body: `Order #${deliveryData.orderId} for ${deliveryData.customerName}`,
              },
              sound: 'default',
              badge: 1,
            },
          },
        },
      };

      // Send the notification
      const response = await admin.messaging().send(message);
      console.log('Notification sent successfully:', response);
      return response;
    } catch (error) {
      console.error('Error sending notification:', error);
      return null;
    }
  });
