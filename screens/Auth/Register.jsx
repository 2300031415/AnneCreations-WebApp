// RegisterScreen.js
import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import PropTypes from 'prop-types';
import { Ionicons } from '@expo/vector-icons';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

import FloatingLabelInput from '../../components/FloatInput';
import Button from '../../components/Button';
import { COLORS, SPACING } from '../../styles/globals';
import { useAuthStore } from '../../store/authStore';
import { useNavigation } from '@react-navigation/native';
import OTPModal from "../../components/OTPModal/OTPModal";
import { CommonActions } from '@react-navigation/native';
const getKeyboardType = (field) => {
  if (field === 'mobile') return 'phone-pad';
  if (field === 'email') return 'email-address';
  return 'default';
};

const PasswordVisibilityToggle = ({ isVisible, onToggle }) => (
  <TouchableOpacity
    onPress={onToggle}
    style={styles.iconContainer}
    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
  >
    <Ionicons name={isVisible ? 'eye' : 'eye-off'} size={22} color="#333" />
  </TouchableOpacity>
);

PasswordVisibilityToggle.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
};

const RegisterScreen = ({ initialValues = {}, onRegister }) => {
  const { sendOtp, register } = useAuthStore(); // ✅ use register directly, not storeOTP
  const navigation = useNavigation();

  const [form, setForm] = useState({
    firstName: initialValues.firstName || '',
    lastName: initialValues.lastName || '',
    mobile: initialValues.mobile || '',
    email: initialValues.email || '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);

  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [pendingRegisterData, setPendingRegisterData] = useState(null);

  const inputRefs = {
    firstName: useRef(null),
    lastName: useRef(null),
    mobile: useRef(null),
    email: useRef(null),
    password: useRef(null),
    confirmPassword: useRef(null),
  };

  const handleInputChange = (field, value) => {
    if (field === 'firstName' || field === 'lastName') {
      value = value.replace(/[^A-Za-z]/g, '');
    }

    if (field === 'mobile') {
      if (value.startsWith('+')) {
        value = '+' + value.slice(1).replace(/[^0-9]/g, '').slice(0, 12);
      } else {
        value = value.replace(/[^0-9]/g, '').slice(0, 12);
      }
    }

    setForm((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));
    setMessage('');
  };

  const nameRegex = /^[A-Za-z]+$/;
  const validateAllFields = () => ({
    firstName: !nameRegex.test(form.firstName.trim()),
    lastName: !nameRegex.test(form.lastName.trim()),
    email: !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email),
    mobile: !/^\+?\d{10,12}$/.test(form.mobile),
    password: !(form.password.length >= 6),
    confirmPassword: form.confirmPassword !== form.password,
  });

  const getFieldError = (field) => {
    const errors = validateAllFields();
    if (touched[field] && errors[field]) {
      switch (field) {
        case 'firstName':
          return 'First name must contain only letters (A–Z).';
        case 'lastName':
          return 'Last name must contain only letters (A–Z).';
        case 'email':
          return 'Enter a valid email address.';
        case 'mobile':
          return 'Enter a valid mobile number (10–12 digits, optional +).';
        case 'password':
          return 'Password must be at least 6 characters.';
        case 'confirmPassword':
          return 'Passwords do not match.';
        default:
          return 'This field is required.';
      }
    }
    return '';
  };

  const validateInputs = () => {
    const errors = validateAllFields();
    const hasErrors = Object.values(errors).some(Boolean);

    const allTouched = {};
    Object.keys(errors).forEach((key) => (allTouched[key] = true));
    setTouched(allTouched);

    if (hasErrors) {
      setMessage('Please correct the highlighted fields.');
      setMessageType('error');
      return false;
    }

    setMessage('');
    return true;
  };

  // 🔹 Step 1: Send OTP & open modal
  const handleSendOtpAndOpenModal = async () => {
    if (!validateInputs()) return;

    if (!/^\+?\d{10,12}$/.test(form.mobile)) {
      setMessage('Enter a valid mobile number to send OTP.');
      setMessageType('error');
      return;
    }

    try {
      setOtpLoading(true);
      const res = await sendOtp(form.mobile);
      if (res?.success) {
        setPendingRegisterData({ ...form });
        setOtpModalVisible(true);
        setMessage('OTP sent successfully! Please verify.');
        setMessageType('success');
      } else {
        setMessage(res?.error || 'Failed to send OTP.');
        setMessageType('error');
      }
    } catch (error) {
      console.error(error);
      setMessage('Something went wrong while sending OTP.');
      setMessageType('error');
    } finally {
      setOtpLoading(false);
    }
  };

  // 🔹 Step 2: Verify OTP & Register (mirrors web logic)
  const handleRegisterAfterOTP = useCallback(
    async (otpValue) => {
      if (!pendingRegisterData) return;
      setLoading(true);
      setMessage('');

      try {
        const registrationData = { ...pendingRegisterData, otp: otpValue }; // ✅ match web key
        const result = await register(registrationData);

       if (result?.success) {
  setMessage('🎉 Registration successful!');
  setMessageType('success');

  // ✅ Clear form fields after success
  setForm({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  setTouched({});
  setPendingRegisterData(null);

  setTimeout(() => {
    setOtpModalVisible(false);
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Layout' }],
      })
    );
  }, 0);

        } else {
          setMessage(result?.error || 'OTP verification or registration failed.');
          setMessageType('error');
        }
      } catch (error) {
        console.error(error);
        setMessage(
          error?.response?.data?.error ||
            'Something went wrong during registration.'
        );
        setMessageType('error');
      } finally {
        setLoading(false);
      }
    },
    [pendingRegisterData]
  );

  const fieldOrder = [
    'firstName',
    'lastName',
    'mobile',
    'email',
    'password',
    'confirmPassword',
  ];

  const getNextField = (field) => fieldOrder[fieldOrder.indexOf(field) + 1];

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.white, paddingBottom: 120 }}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <KeyboardAwareScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: SPACING.lg,
          paddingBottom: SPACING.xl,
        }}
        enableOnAndroid
        keyboardShouldPersistTaps="handled"
        extraHeight={250}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formContainer}>
          {message ? (
            <Text
              style={[
                styles.messageText,
                messageType === 'success'
                  ? { color: '#18ff4eff' }
                  : { color: 'red' },
              ]}
            >
              {message}
            </Text>
          ) : null}

          {fieldOrder.map((field) => {
            const label =
              field === 'confirmPassword'
                ? 'Confirm Password'
                : field.charAt(0).toUpperCase() + field.slice(1);

            const secureEntry =
              field === 'password'
                ? !showPassword
                : field === 'confirmPassword'
                ? !showConfirmPassword
                : false;

            let rightIcon = null;
            if (field === 'password')
              rightIcon = (
                <PasswordVisibilityToggle
                  isVisible={showPassword}
                  onToggle={() => setShowPassword((p) => !p)}
                />
              );
            if (field === 'confirmPassword')
              rightIcon = (
                <PasswordVisibilityToggle
                  isVisible={showConfirmPassword}
                  onToggle={() => setShowConfirmPassword((p) => !p)}
                />
              );

            return (
              <FloatingLabelInput
                key={field}
                ref={inputRefs[field]}
                label={label}
                value={form[field]}
                onChangeText={(text) => handleInputChange(field, text)}
                keyboardType={getKeyboardType(field)}
                secureTextEntry={secureEntry}
                showError={!!getFieldError(field)}
                errorMessage={getFieldError(field)}
                containerStyle={styles.inputWrapper}
                rightIcon={rightIcon}
                returnKeyType={field === 'confirmPassword' ? 'done' : 'next'}
                onSubmitEditing={() => {
                  const nextField = getNextField(field);
                  if (nextField && inputRefs[nextField]?.current) {
                    inputRefs[nextField].current.focus();
                  } else {
                    handleSendOtpAndOpenModal();
                  }
                }}
              />
            );
          })}

          <View style={styles.buttonContainer}>
            <Button
              title={loading ? 'Registering...' : 'Register'}
              onPress={handleSendOtpAndOpenModal}
              disabled={loading || otpLoading}
            />
          </View>
        </View>
      </KeyboardAwareScrollView>

      {/* OTP Modal */}
      <OTPModal
        visible={otpModalVisible}
        onClose={() => setOtpModalVisible(false)}
        mobileNumber={form.mobile}
        formData={pendingRegisterData}
        onSubmitOtp={handleRegisterAfterOTP} // ✅ register after OTP verify
      />
    </View>
  );
};

RegisterScreen.propTypes = {
  initialValues: PropTypes.shape({
    firstName: PropTypes.string,
    lastName: PropTypes.string,
    mobile: PropTypes.string,
    email: PropTypes.string,
  }),
  onRegister: PropTypes.func,
};

const styles = StyleSheet.create({
  formContainer: { width: '100%' },
  inputWrapper: { width: '100%', marginBottom: 0 },
  iconContainer: {
    position: 'absolute',
    right: 5,
    justifyContent: 'center',
    alignItems: 'center',
    top: 5,
    width: 30,
    zIndex: 3,
  },
  buttonContainer: { marginTop: 10, alignItems: 'center' },
  messageText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
});

export default RegisterScreen;
