/**
 * Auth-related type definitions
 */

export interface User {
  uid: string;
  email: string;
  phoneNumber?: string;
  isPhoneVerified: boolean;
  displayName?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface OtpVerification {
  phoneNumber: string;
  confirmationResult: any; // FirebaseAuthTypes.ConfirmationResult
  otp: string;
}
