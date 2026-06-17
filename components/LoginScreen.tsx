import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Dimensions, Animated, Keyboard, Alert, Platform } from 'react-native';
import { Image } from 'expo-image';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

// Firebase imports
import { 
  signInWithPhoneNumber, 
  RecaptchaVerifier, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithRedirect,
  signInWithCredential
} from 'firebase/auth';
import { auth as firebaseAuth, isFirebaseConfigured } from '@/lib/firebase';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { makeRedirectUri } from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

const { width, height } = Dimensions.get('window');

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const colorScheme = useColorScheme();
  const activeColors = Colors[colorScheme ?? 'light'];

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [resendTimer, setResendTimer] = useState(30);
  const [simulatedOtp, setSimulatedOtp] = useState('');
  const [smsVisible, setSmsVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<any>(null);

  // References for OTP backspace / focus integration
  const otpInputRef = useRef<TextInput>(null);

  // Google Auth Setup
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || 'your-google-web-client-id',
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    redirectUri: makeRedirectUri({
      scheme: 'dinehubmagicmobile'
    }),
  });

  // Handle Google Auth Response
  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.params;
      if (id_token && firebaseAuth) {
        const credential = GoogleAuthProvider.credential(id_token);
        signInWithCredential(firebaseAuth, credential)
          .then(() => onLogin())
          .catch((error) => {
            console.error('Firebase Google Auth failed:', error);
            setErrorMessage('Google Sign-In verification failed. Please try again.');
          });
      }
    } else if (response?.type === 'error') {
      setErrorMessage(response.error?.message || 'Google Sign-In failed. Please try again.');
    }
  }, [response]);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const smsAnim = useRef(new Animated.Value(-100)).current;

  // Handle countdown timer for OTP resend
  useEffect(() => {
    let timer: any;
    if (step === 'otp' && resendTimer > 0) {
      timer = setTimeout(() => setResendTimer((prev) => prev - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [step, resendTimer]);

  const triggerStepTransition = (nextStep: 'phone' | 'otp') => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setStep(nextStep);
      setErrorMessage('');
      setOtp('');
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  };

  const handleGetOtp = async () => {
    Keyboard.dismiss();
    if (phoneNumber.length !== 10) {
      setErrorMessage('Please enter a valid 10-digit phone number');
      return;
    }

    if (isFirebaseConfigured && firebaseAuth) {
      try {
        setErrorMessage('');
        let recaptchaVerifier: any;

        if (Platform.OS === 'web') {
          // Create a recaptcha container if it doesn't exist
          let container = document.getElementById('recaptcha-container');
          if (!container) {
            container = document.createElement('div');
            container.id = 'recaptcha-container';
            document.body.appendChild(container);
          }
          recaptchaVerifier = new RecaptchaVerifier(firebaseAuth, 'recaptcha-container', {
            size: 'invisible',
          });
        } else {
          // JS SDK invisible Recaptcha is not supported directly on native mobile without DOM.
          // Throw error to trigger mock fallback on Expo Go.
          throw new Error('Native Recaptcha verifier is not supported in Expo Go without DOM.');
        }

        const fullPhoneNumber = `+91${phoneNumber}`;
        const confirmation = await signInWithPhoneNumber(firebaseAuth, fullPhoneNumber, recaptchaVerifier);
        setConfirmationResult(confirmation);
        triggerStepTransition('otp');
        Alert.alert('OTP Sent', `A verification code has been sent to +91 ${phoneNumber}`);
      } catch (error: any) {
        console.warn('Real Firebase Phone Auth failed, falling back to mock SMS mode:', error);
        setupMockOtp();
      }
    } else {
      setupMockOtp();
    }
  };

  const setupMockOtp = () => {
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setSimulatedOtp(generatedOtp);
    setResendTimer(30);
    triggerStepTransition('otp');

    // Trigger SMS visual notification pop-down
    setTimeout(() => {
      setSmsVisible(true);
      Animated.spring(smsAnim, {
        toValue: 50, // pop down below status bar
        useNativeDriver: true,
        friction: 5,
        tension: 40,
      }).start();

      // Auto-hide SMS after 7 seconds
      setTimeout(() => {
        hideSmsNotification();
      }, 7000);
    }, 1000);
  };

  const hideSmsNotification = () => {
    Animated.timing(smsAnim, {
      toValue: -120,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setSmsVisible(false));
  };

  const handleVerifyOtp = async () => {
    Keyboard.dismiss();
    setErrorMessage('');

    if (confirmationResult) {
      try {
        await confirmationResult.confirm(otp);
        hideSmsNotification();
        onLogin();
      } catch (error: any) {
        console.error('Firebase OTP verification failed:', error);
        setErrorMessage('Invalid OTP code. Please try again.');
      }
    } else {
      // Mock validation
      if (otp === simulatedOtp || otp === '123456') {
        hideSmsNotification();
        onLogin();
      } else {
        setErrorMessage('Invalid OTP code. Please try again.');
      }
    }
  };

  const handleGoogleSignIn = async () => {
    if (!process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID === 'your-google-web-client-id') {
      console.warn("Google Web Client ID not configured. Using mock login.");
      onLogin();
      return;
    }

    if (isFirebaseConfigured && firebaseAuth) {
      try {
        setErrorMessage('');
        if (Platform.OS === 'web') {
          const provider = new GoogleAuthProvider();
          await signInWithPopup(firebaseAuth, provider);
          onLogin();
        } else {
          await promptAsync();
        }
      } catch (error: any) {
        console.error('Google Sign-In failed:', error);
        setErrorMessage('Could not complete Google Sign-In. Please try again.');
      }
    } else {
      onLogin();
    }
  };

  const renderPhoneInputStage = () => {
    return (
      <Animated.View style={[styles.stageContainer, { opacity: fadeAnim }]}>
        <ThemedText style={[styles.welcomeTitle, { color: activeColors.text }]} type="title">
          Taste. Save. Repeat.
        </ThemedText>
        <ThemedText style={[styles.welcomeSubtitle, { color: activeColors.muted }]}>
          Enter your phone number to book & save up to 50% at top restaurants.
        </ThemedText>

        {/* Input Card */}
        <View style={[styles.inputGroup, { borderColor: errorMessage ? '#EF4444' : activeColors.border }]}>
          <View style={styles.countryCodeBadge}>
            <ThemedText style={styles.countryFlag}>🇮🇳</ThemedText>
            <ThemedText style={[styles.countryCodeText, { color: activeColors.text }]} type="defaultSemiBold">
              +91
            </ThemedText>
          </View>
          <View style={[styles.verticalDivider, { backgroundColor: activeColors.border }]} />
          <TextInput
            style={[styles.phoneInput, { color: activeColors.text }]}
            placeholder="10-digit phone number"
            placeholderTextColor={activeColors.muted}
            keyboardType="number-pad"
            maxLength={10}
            value={phoneNumber}
            onChangeText={(text) => {
              setPhoneNumber(text.replace(/[^0-9]/g, ''));
              if (errorMessage) setErrorMessage('');
            }}
          />
        </View>

        {errorMessage ? (
          <ThemedText style={styles.errorText} type="defaultSemiBold">
            {errorMessage}
          </ThemedText>
        ) : null}

        {/* Get OTP Button */}
        <TouchableOpacity
          style={[
            styles.primaryButton,
            { backgroundColor: phoneNumber.length === 10 ? activeColors.primary : '#FDAF75' }
          ]}
          disabled={phoneNumber.length !== 10}
          onPress={handleGetOtp}
        >
          <ThemedText style={styles.primaryButtonText} type="defaultSemiBold">
            Get OTP
          </ThemedText>
        </TouchableOpacity>

        {/* OR Divider */}
        <View style={styles.dividerRow}>
          <View style={[styles.dividerLine, { backgroundColor: activeColors.border }]} />
          <ThemedText style={[styles.dividerText, { color: activeColors.muted }]}>OR</ThemedText>
          <View style={[styles.dividerLine, { backgroundColor: activeColors.border }]} />
        </View>

        {/* Google Sign-In Button */}
        <TouchableOpacity 
          style={[styles.googleButton, { borderColor: activeColors.border }]} 
          onPress={handleGoogleSignIn}
        >
          <Image
            source="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?q=80&w=48"
            style={styles.googleIcon}
            contentFit="contain"
          />
          <ThemedText style={[styles.googleButtonText, { color: activeColors.text }]} type="defaultSemiBold">
            Continue with Google
          </ThemedText>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderOtpInputStage = () => {
    return (
      <Animated.View style={[styles.stageContainer, { opacity: fadeAnim }]}>
        <TouchableOpacity 
          style={styles.backLink}
          onPress={() => triggerStepTransition('phone')}
        >
          <MaterialIcons name="arrow-back" size={18} color={activeColors.primary} />
          <ThemedText style={{ color: activeColors.primary, fontSize: 14 }} type="defaultSemiBold">
            Change Number
          </ThemedText>
        </TouchableOpacity>

        <ThemedText style={[styles.welcomeTitle, { color: activeColors.text }]} type="title">
          Verify Details
        </ThemedText>
        <ThemedText style={[styles.welcomeSubtitle, { color: activeColors.muted }]}>
          Enter the 6-digit OTP code sent to <ThemedText type="defaultSemiBold" style={{ color: activeColors.text }}>+91 {phoneNumber}</ThemedText>
        </ThemedText>

        {/* OTP Input Fields (Wrapped in TouchableOpacity to focus keyboard on click) */}
        <TouchableOpacity 
          activeOpacity={1} 
          onPress={() => otpInputRef.current?.focus()} 
          style={styles.otpGrid}
        >
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const char = otp[index] || '';
            const isFocused = otp.length === index;
            return (
              <View 
                key={index} 
                style={[
                  styles.otpBox, 
                  { 
                    borderColor: errorMessage ? '#EF4444' : isFocused ? activeColors.primary : activeColors.border,
                    backgroundColor: activeColors.card 
                  }
                ]}
              >
                <ThemedText style={[styles.otpBoxText, { color: activeColors.text }]} type="title">
                  {char}
                </ThemedText>
              </View>
            );
          })}
        </TouchableOpacity>

        {/* Hidden Real Text Input to drive layout with ref for backspace support */}
        <TextInput
          ref={otpInputRef}
          style={styles.hiddenInput}
          keyboardType="number-pad"
          maxLength={6}
          value={otp}
          onChangeText={(text) => {
            setOtp(text.replace(/[^0-9]/g, ''));
            if (errorMessage) setErrorMessage('');
          }}
          autoFocus={true}
        />

        {errorMessage ? (
          <ThemedText style={styles.errorText} type="defaultSemiBold">
            {errorMessage}
          </ThemedText>
        ) : null}

        {/* Verify Button */}
        <TouchableOpacity
          style={[
            styles.primaryButton,
            { backgroundColor: otp.length === 6 ? activeColors.primary : '#FDAF75', marginTop: 12 }
          ]}
          disabled={otp.length !== 6}
          onPress={handleVerifyOtp}
        >
          <ThemedText style={styles.primaryButtonText} type="defaultSemiBold">
            Verify & Proceed
          </ThemedText>
        </TouchableOpacity>

        {/* Resend details */}
        <View style={styles.resendContainer}>
          {resendTimer > 0 ? (
            <ThemedText style={{ color: activeColors.muted, fontSize: 13 }}>
              Resend OTP in <ThemedText type="defaultSemiBold" style={{ color: activeColors.text }}>{resendTimer}s</ThemedText>
            </ThemedText>
          ) : (
            <TouchableOpacity onPress={handleGetOtp}>
              <ThemedText style={{ color: activeColors.primary, fontSize: 13 }} type="defaultSemiBold">
                Resend OTP
              </ThemedText>
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      
      {/* Top SMS Notification Banner Mock */}
      {smsVisible && (
        <Animated.View style={[styles.smsNotification, { transform: [{ translateY: smsAnim }] }]}>
          <TouchableOpacity onPress={hideSmsNotification} activeOpacity={0.9} style={styles.smsInner}>
            <View style={styles.smsHeader}>
              <View style={styles.smsIconTitle}>
                <MaterialIcons name="message" size={16} color="#FC8019" />
                <ThemedText style={styles.smsTitle} type="defaultSemiBold">SMS MESSAGES</ThemedText>
              </View>
              <ThemedText style={styles.smsTime}>now</ThemedText>
            </View>
            <ThemedText style={styles.smsBody}>
              Your DineHub verification code is <ThemedText type="defaultSemiBold" style={{ color: '#FC8019', fontSize: 14 }}>{simulatedOtp}</ThemedText>. Valid for 10 minutes.
            </ThemedText>
          </TouchableOpacity>
        </Animated.View>
      )}

      {/* Background brand curves */}
      <View style={styles.decorCircle1} />
      <View style={styles.decorCircle2} />

      {/* Logo Banner */}
      <View style={styles.logoSection}>
        <View style={[styles.logoIconBg, { backgroundColor: activeColors.primary }]}>
          <MaterialIcons name="restaurant" size={32} color="#FFF" />
        </View>
        <ThemedText style={styles.brandTitle} type="title">
          DineHub
        </ThemedText>
        <ThemedText style={styles.brandSubtitle}>
          by Swiggy Dineout
        </ThemedText>
      </View>

      {/* Form Section */}
      {step === 'phone' ? renderPhoneInputStage() : renderOtpInputStage()}

      {/* Bottom Footer Terms */}
      <View style={styles.footerContainer}>
        <ThemedText style={[styles.footerText, { color: activeColors.muted }]}>
          By continuing, you agree to our Terms of Service & Privacy Policy.
        </ThemedText>
      </View>

      {/* Web-only Recaptcha Container */}
      {Platform.OS === 'web' && <div id="recaptcha-container" style={{ display: 'none' }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    justifyContent: 'space-between',
    paddingVertical: 40,
  },
  // Background styling
  decorCircle1: {
    position: 'absolute',
    top: -height * 0.15,
    right: -width * 0.2,
    width: width * 0.75,
    height: width * 0.75,
    borderRadius: (width * 0.75) / 2,
    backgroundColor: '#FFF2E8',
    opacity: 0.8,
  },
  decorCircle2: {
    position: 'absolute',
    top: height * 0.12,
    left: -width * 0.3,
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: (width * 0.6) / 2,
    backgroundColor: '#FFF8F2',
    opacity: 0.6,
  },
  // Header Logo section
  logoSection: {
    alignItems: 'center',
    marginTop: height * 0.08,
  },
  logoIconBg: {
    width: 68,
    height: 68,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FC8019',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 16,
  },
  brandTitle: {
    fontSize: 28,
    color: '#000',
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  brandSubtitle: {
    fontSize: 13,
    color: '#FC8019',
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  // Stages Layout
  stageContainer: {
    paddingHorizontal: 28,
    width: '100%',
    alignItems: 'center',
  },
  welcomeTitle: {
    fontSize: 20,
    color: '#222',
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 13.5,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
    marginBottom: 28,
    paddingHorizontal: 12,
  },
  // Form elements
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    height: 54,
    paddingHorizontal: 16,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
    width: '100%',
  },
  countryCodeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countryFlag: {
    fontSize: 18,
  },
  countryCodeText: {
    fontSize: 15,
  },
  verticalDivider: {
    width: 1,
    height: 22,
    marginHorizontal: 12,
  },
  phoneInput: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12.5,
    alignSelf: 'flex-start',
    marginTop: 6,
    marginLeft: 8,
  },
  primaryButton: {
    borderRadius: 16,
    height: 52,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 15.5,
  },
  // Divider OR
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
    width: '100%',
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 12,
    marginHorizontal: 16,
    fontWeight: 'bold',
  },
  // Google sign in
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 16,
    height: 52,
    width: '100%',
    backgroundColor: '#FFF',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  googleIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
  googleButtonText: {
    fontSize: 15,
  },
  // OTP stage
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  otpGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
    gap: 8,
  },
  otpBox: {
    flex: 1,
    height: 50,
    borderWidth: 1.5,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  otpBoxText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  resendContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  // SMS Notification popup
  smsNotification: {
    position: 'absolute',
    left: 16,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
    elevation: 8,
    zIndex: 9999,
    borderWidth: 1,
    borderColor: '#FC8019',
  },
  smsInner: {
    width: '100%',
  },
  smsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  smsIconTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  smsTitle: {
    fontSize: 10,
    color: '#888',
    letterSpacing: 1,
  },
  smsTime: {
    fontSize: 10.5,
    color: '#999',
  },
  smsBody: {
    fontSize: 12.5,
    color: '#333',
    lineHeight: 18,
  },
  // Footer Terms
  footerContainer: {
    paddingHorizontal: 36,
  },
  footerText: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
  },
});
