/**
 * Navigation type definitions for React Navigation
 */

export type AuthStackParamList = {
  Login: undefined;
  OtpVerification: { phoneNumber?: string };
};

export type MainStackParamList = {
  Deliveries: undefined;
  OptimisedRoute: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};
