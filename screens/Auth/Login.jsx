import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import FloatingLabelInput from '../../components/FloatInput';
import { useNavigation } from '@react-navigation/native';

import {
  COLORS,
  container,
  FONT_SIZES,
  SPACING,
} from '../../styles/globals';
import Button from '../../components/Button';
import { useAuthStore } from '../../store/authStore';

const Login = () => {
  const navigation = useNavigation();
  const { login, isLoading } = useAuthStore();

  const [form, setForm] = useState({ mobile: '', password: '' });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false); // 🔥 NEW: track if form was submitted

  // ---------------------------
  // Handlers & Validators
  // ---------------------------
  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setMessage('');
  };

  const validateField = (field) => {
    if (field === 'mobile') {
      return !form.mobile.trim() ||
        !/^[0-9]{10}$/.test(form.mobile)
        ? 'Invalid mobile number'
        : '';
    }

    if (field === 'password') {
      return !form.password.trim() ? 'Password is required' : '';
    }

    return '';
  };

  const validateInputs = () => {
    const mobileError = validateField('mobile');
    const passwordError = validateField('password');

    if (mobileError || passwordError) {
      setMessage('Please fill out all fields correctly.');
      setMessageType('error');
      return false;
    }

    return true;
  };

  const handleLogin = async () => {
    if (isSubmitting || isLoading) return;

    setSubmitted(true); // 🔥 Mark form as submitted to show validation errors

    if (!validateInputs()) return;

    setIsSubmitting(true);
    setMessage('');
    setMessageType('');

    try {
      const response = await login(form.mobile, form.password);

      if (response.success) {
        setMessage('Login successful!');
        setMessageType('success');
        setForm({ mobile: '', password: '' });
        navigation.replace('Layout');
      } else {
        const errorMessage = response.error || 'Login failed. Please try again.';
        setMessage(errorMessage);
        setMessageType('error');
      }
    } catch (error) {
      setMessage('An unexpected error occurred.');
      setMessageType('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 🔥 Show validation messages only after submit
  const mobileError = submitted ? validateField('mobile') : '';
  const passwordError = submitted ? validateField('password') : '';

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.container}>
        {message ? (
          <Text
            style={[
              styles.message,
              messageType === 'error' ? styles.errorText : styles.successText,
            ]}
          >
            {message}
          </Text>
        ) : null}

        <FloatingLabelInput
          label="Mobile Number"
          value={form.mobile}
          onChangeText={(text) => handleInputChange('mobile', text)}
          keyboardType="phone-pad"
          showError={!!mobileError}
          errorMessage={mobileError}
        />

        <FloatingLabelInput
          label="Password"
          value={form.password}
          onChangeText={(text) => handleInputChange('password', text)}
          secureTextEntry={!showPassword}
          showError={!!passwordError}
          errorMessage={passwordError}
          rightIcon={
            <TouchableOpacity onPress={() => setShowPassword((prev) => !prev)}>
              <MaterialCommunityIcons
                name={showPassword ? 'eye-off' : 'eye'}
                size={22}
                color="#999"
                style={{ padding: 4 }}
              />
            </TouchableOpacity>
          }
        />

        <TouchableOpacity
          onPress={() => navigation.navigate('Email')}
          style={styles.forgotbox}
        >
          <Text style={styles.forgotlink}>Forgot Password?</Text>
        </TouchableOpacity>
        {/* <TouchableOpacity onPress={()=>navigation.navigate("ResetPsswd")}><Text>Goto reset password</Text></TouchableOpacity> */}

        <View style={styles.box}>
          <Button
            title={isSubmitting || isLoading ? 'Logging in...' : 'Login'}
            onPress={handleLogin}
            disabled={isSubmitting || isLoading}
          />
        </View>

        {/* Quick Login for Development */}
        <View style={{ marginTop: 20 }}>
          <TouchableOpacity
            onPress={() => {
              setForm({ mobile: '8712526698', password: 'admin@123' });
              setSubmitted(false);
            }}
            style={styles.quickLoginButton}
          >
            <Text style={styles.quickLoginText}>Quick Login (Admin)</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

// ---------------------------
// Styles
// ---------------------------
export const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: COLORS.white,
  },
  container: {
    ...container,
  },
  box: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  forgotbox: {
    marginVertical: 20,
    alignSelf: 'flex-end',
  },
  forgotlink: {
    color: COLORS.secondary,
    fontSize: FONT_SIZES.small,
    marginBlock: -SPACING.sm,
    textDecorationLine: 'underline',
  },
  message: {
    marginBottom: SPACING.md,
    fontSize: FONT_SIZES.small,
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
  },
  successText: {
    color: 'green',
  },
  quickLoginButton: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  quickLoginText: {
    color: COLORS.secondary,
    fontWeight: 'bold',
  },
});

export default Login;
