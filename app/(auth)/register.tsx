import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeInUp, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const PRIMARY_COLOR = '#0B3108';
const LIGHT_COLOR = '#E6F7E5';

export default function Register() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Step 1: Personal Details
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');

  // Step 2: Government IDs
  const [panNumber, setPanNumber] = useState('');
  const [aadharNumber, setAadharNumber] = useState('');

  // Step 3: User Type
  const [userType, setUserType] = useState('');

  // Step 4: Password
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleNextStep = () => {
    if (step === 1) {
      if (!name || !email || !mobile) {
        Alert.alert('Error', 'Please fill all personal details');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        Alert.alert('Error', 'Please enter valid email');
        return;
      }
      if (!/^\d{10}$/.test(mobile)) {
        Alert.alert('Error', 'Please enter valid 10-digit mobile number');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!panNumber || !aadharNumber) {
        Alert.alert('Error', 'Please fill both PAN and Aadhar');
        return;
      }
      // Check for duplicates (API call)
      checkDuplicates(email, mobile, panNumber);
    } else if (step === 3) {
      if (!userType) {
        Alert.alert('Error', 'Please select user type');
        return;
      }
      setStep(4);
    } else if (step === 4) {
      if (!password || !confirmPassword) {
        Alert.alert('Error', 'Please enter password');
        return;
      }
      if (password !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        return;
      }
      if (!agreeTerms) {
        Alert.alert('Error', 'Please agree to terms and conditions');
        return;
      }
      handleRegister();
    }
  };

  const checkDuplicates = (emailVal: string, mobileVal: string, panVal: string) => {
    // Simulate API check
    const existingUsers = ['user@jayantbiswas.com', '1234567890', 'ABCDE1234F'];
    if (
      existingUsers.includes(emailVal) ||
      existingUsers.includes(mobileVal) ||
      existingUsers.includes(panVal)
    ) {
      Alert.alert(
        'User Already Exists',
        'You are already registered. Please log in using your existing ARN.'
      );
    } else {
      setStep(3);
    }
  };

  const handleRegister = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setLoading(false);
        // Generate ARN (simulation)
        const arn = `ARN-${Date.now().toString().slice(-9)}`;
        Alert.alert(
          'Registration Successful',
          `Your ARN: ${arn}\n\nYou can now login with your email and password.`,
          [
            {
              text: 'Login',
              onPress: () => router.replace('/(auth)/login'),
            },
          ]
        );
      }, 2000);
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', 'Registration failed. Please try again.');
    }
  };

  const userTypeOptions = [
    { id: 'investor', label: 'Investor', icon: 'briefcase-outline' },
    { id: 'employee', label: 'Employee', icon: 'business-outline' },
    {
      id: 'associate',
      label: 'Employee + Investor',
      icon: 'people-outline',
    },
  ];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Gradient Background */}
      <LinearGradient
        colors={[PRIMARY_COLOR, '#1a5c0f']}
        style={styles.gradientBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={[styles.circle, styles.circle1]} />
        <View style={[styles.circle, styles.circle2]} />
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => (step > 1 ? setStep(step - 1) : router.back())}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        {/* Header */}
        <Animated.View entering={FadeInUp.duration(800).springify()} style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Step {step} of 4</Text>
        </Animated.View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          {[1, 2, 3, 4].map((s) => (
            <View
              key={s}
              style={[styles.progressDot, s <= step && styles.progressDotActive]}
            />
          ))}
        </View>

        {/* Form Card */}
        <Animated.View
          entering={FadeInDown.duration(1000).delay(100).springify()}
          style={styles.formCard}
        >
          {/* STEP 1: Personal Details */}
          {step === 1 && (
            <>
              <Text style={styles.stepTitle}>Personal Information</Text>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your full name"
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Mobile Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter 10-digit mobile"
                  value={mobile}
                  onChangeText={setMobile}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
              </View>
            </>
          )}

          {/* STEP 2: Government IDs */}
          {step === 2 && (
            <>
              <Text style={styles.stepTitle}>Government Identity</Text>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>PAN Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., ABCDE1234F"
                  value={panNumber}
                  onChangeText={setPanNumber}
                  autoCapitalize="characters"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Aadhar Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 1234 5678 9012"
                  value={aadharNumber}
                  onChangeText={setAadharNumber}
                  keyboardType="phone-pad"
                  maxLength={12}
                />
              </View>
            </>
          )}

          {/* STEP 3: User Type */}
          {step === 3 && (
            <>
              <Text style={styles.stepTitle}>Account Type</Text>
              <Text style={styles.stepDescription}>
                Select the type of account you want to create
              </Text>

              {userTypeOptions.map((type) => (
                <TouchableOpacity
                  key={type.id}
                  style={[
                    styles.typeButton,
                    userType === type.id && styles.typeButtonSelected,
                  ]}
                  onPress={() => setUserType(type.id)}
                >
                  <Ionicons
                    name={type.icon as any}
                    size={28}
                    color={userType === type.id ? '#fff' : PRIMARY_COLOR}
                  />
                  <View style={styles.typeContent}>
                    <Text
                      style={[
                        styles.typeLabel,
                        userType === type.id && styles.typeLabelSelected,
                      ]}
                    >
                      {type.label}
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.typeCheckbox,
                      userType === type.id && styles.typeCheckboxSelected,
                    ]}
                  >
                    {userType === type.id && (
                      <Ionicons name="checkmark" size={16} color={PRIMARY_COLOR} />
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </>
          )}

          {/* STEP 4: Password */}
          {step === 4 && (
            <>
              <Text style={styles.stepTitle}>Create Password</Text>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordWrapper}>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Ionicons
                      name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color="#999"
                    />
                  </TouchableOpacity>
                </View>
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>Confirm Password</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={true}
                />
              </View>

              <TouchableOpacity
                style={styles.termsContainer}
                onPress={() => setAgreeTerms(!agreeTerms)}
              >
                <View
                  style={[
                    styles.termsCheckbox,
                    agreeTerms && styles.termsCheckboxChecked,
                  ]}
                >
                  {agreeTerms && (
                    <Ionicons name="checkmark" size={14} color="#fff" />
                  )}
                </View>
                <Text style={styles.termsText}>
                  I agree to Terms & Conditions and Privacy Policy
                </Text>
              </TouchableOpacity>
            </>
          )}

          {/* Action Buttons */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleNextStep}
            disabled={loading}
          >
            <LinearGradient
              colors={loading ? ['#999', '#777'] : [PRIMARY_COLOR, '#1a5c0f']}
              style={styles.gradientButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.buttonText}>
                {loading
                  ? 'Processing...'
                  : step === 4
                  ? 'Complete Registration'
                  : 'Next'}
              </Text>
              {!loading && <Ionicons name="arrow-forward" size={20} color="#fff" />}
            </LinearGradient>
          </TouchableOpacity>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
              <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PRIMARY_COLOR,
  },
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '40%',
  },
  circle: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 999,
  },
  circle1: {
    width: 200,
    height: 200,
    top: -50,
    right: -50,
  },
  circle2: {
    width: 150,
    height: 150,
    top: 80,
    left: -30,
  },
  scrollView: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  progressDot: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  progressDotActive: {
    backgroundColor: LIGHT_COLOR,
  },
  formCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 13,
    color: '#999',
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: PRIMARY_COLOR,
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f8faf7',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8faf7',
    borderRadius: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  typeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8faf7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  typeButtonSelected: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  typeContent: {
    flex: 1,
    marginLeft: 12,
  },
  typeLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_COLOR,
  },
  typeLabelSelected: {
    color: '#fff',
  },
  typeCheckbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
  },
  typeCheckboxSelected: {
    backgroundColor: '#fff',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  termsCheckbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  termsCheckboxChecked: {
    backgroundColor: PRIMARY_COLOR,
  },
  termsText: {
    fontSize: 13,
    color: '#666',
    flex: 1,
    lineHeight: 18,
  },
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  gradientButton: {
    flexDirection: 'row',
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#666',
  },
  loginLink: {
    fontSize: 14,
    color: PRIMARY_COLOR,
    fontWeight: '700',
  },
});
