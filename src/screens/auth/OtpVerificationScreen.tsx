/**
 * OtpVerificationScreen — Mobile number entry + OTP verification
 */
import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRoute, RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../types';
import { COLORS, FONTS, SPACING } from '../../constants';
import { CustomInput, CustomButton } from '../../components';

type OtpVerificationRouteProp = RouteProp<AuthStackParamList, 'OtpVerification'>;
type NavigationProp = StackNavigationProp<AuthStackParamList, 'OtpVerification'>;

const OtpVerificationScreen: React.FC = () => {
  const route = useRoute<OtpVerificationRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  
  const [phoneNumber, setPhoneNumber] = useState(route.params?.phoneNumber || '');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [confirmResult, setConfirmResult] = useState<any>(null); // To store Firebase confirmation result

  const handleSendOtp = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert('Invalid Phone Number', 'Please enter a valid phone number');
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Implement actual Firebase Auth logic
      // const confirmation = await auth().signInWithPhoneNumber(phoneNumber);
      // setConfirmResult(confirmation);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(() => resolve(true), 1000));
      
      // Mock successful response
      setConfirmResult(true);
      Alert.alert('OTP Sent', 'Check your messages for the verification code.');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to send OTP code');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length < 6) {
      Alert.alert('Invalid OTP', 'Please enter a valid 6-digit OTP code');
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Implement actual Firebase verify logic
      // await confirmResult.confirm(otp);

      // Simulate network delay
      await new Promise(resolve => setTimeout(() => resolve(true), 1000));
      
      Alert.alert('Success', 'Phone number verified successfully!');
      // After verification, normally you let the auth state listener transition the user to Main/Home
      // For now we don't need to manually navigate as it depends on your state tree
    } catch (error: any) {
      Alert.alert('Verification Failed', 'Invalid OTP code entered');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.formContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {confirmResult ? 'Enter OTP' : 'Verify Phone'}
          </Text>
          <Text style={styles.subtitle}>
             {confirmResult 
               ? `We sent an OTP code to \n${phoneNumber}`
               : 'Enter your mobile number to receive a verification code'
             }
          </Text>
        </View>

        {!confirmResult ? (
          <>
            <CustomInput
              label="Phone Number"
              placeholder="+1 234 567 8900"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
            />
            <View style={styles.buttonContainer}>
              <CustomButton
                title="Send OTP"
                onPress={handleSendOtp}
                isLoading={isLoading}
              />
            </View>
          </>
        ) : (
          <>
            <CustomInput
              label="OTP Code"
              placeholder="123456"
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              maxLength={6} // Using any as type to bypass CustomInput strict typing just in case
            />
            <View style={styles.buttonContainer}>
              <CustomButton
                title="Verify and Proceed"
                onPress={handleVerifyOtp}
                isLoading={isLoading}
              />
              <CustomButton
                title="Change Phone Number"
                onPress={() => setConfirmResult(null)}
                variant="outline"
                style={{ marginTop: SPACING.md }}
                disabled={isLoading}
              />
            </View>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  formContainer: {
    flex: 1,
    padding: SPACING.xxl,
    justifyContent: 'center',
  },
  header: {
    marginBottom: SPACING.xxxl,
  },
  title: {
    fontSize: FONTS.sizes.hero,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  buttonContainer: {
    marginTop: SPACING.lg,
  },
});

export default OtpVerificationScreen;
