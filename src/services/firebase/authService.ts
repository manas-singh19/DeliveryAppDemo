/**
 * Authentication service — wraps Firebase Auth operations
 * Handles email/password login and phone OTP verification
 */

// TODO: Implement after installing @react-native-firebase/auth

export const authService = {
  /**
   * Sign in with email and password
   */
  signInWithEmail: async (email: string, password: string) => {
    // TODO: auth().signInWithEmailAndPassword(email, password)
  },

  /**
   * Send OTP to phone number
   */
  sendOtp: async (phoneNumber: string) => {
    // TODO: auth().signInWithPhoneNumber(phoneNumber)
  },

  /**
   * Verify OTP code
   */
  verifyOtp: async (confirmationResult: any, code: string) => {
    // TODO: confirmationResult.confirm(code)
  },

  /**
   * Sign out the current user
   */
  signOut: async () => {
    // TODO: auth().signOut()
  },

  /**
   * Get the currently authenticated user
   */
  getCurrentUser: () => {
    // TODO: auth().currentUser
    return null;
  },
};
