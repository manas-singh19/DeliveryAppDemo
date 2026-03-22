/**
 * Notification service — wraps FCM operations
 * Handles push notification permissions, tokens, and listeners
 */

// TODO: Implement after installing @react-native-firebase/messaging

export const notificationService = {
  /**
   * Request notification permissions
   */
  requestPermission: async () => {
    // TODO: messaging().requestPermission()
  },

  /**
   * Get FCM device token
   */
  getToken: async (): Promise<string | null> => {
    // TODO: messaging().getToken()
    return null;
  },

  /**
   * Save FCM token to Firestore for the current user
   */
  saveTokenToFirestore: async (userId: string, token: string) => {
    // TODO: firestore().collection('users').doc(userId).update({ fcmToken: token })
  },

  /**
   * Register foreground notification listener
   */
  onForegroundMessage: (callback: (message: any) => void) => {
    // TODO: messaging().onMessage(callback)
    return () => {};
  },

  /**
   * Register background notification handler
   */
  setBackgroundHandler: () => {
    // TODO: messaging().setBackgroundMessageHandler(async remoteMessage => { ... })
  },

  /**
   * Handle notification tap that opened the app
   */
  onNotificationOpenedApp: (callback: (message: any) => void) => {
    // TODO: messaging().onNotificationOpenedApp(callback)
    return () => {};
  },
};
