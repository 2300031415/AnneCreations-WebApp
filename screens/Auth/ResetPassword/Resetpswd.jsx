import React, { useState, useEffect } from 'react';
import {
  View,
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import FloatingLabelInput from '../../../components/FloatInput';
import { COLORS, SPACING, container, buttonText } from '../../../styles/globals';
import { useAuthStore } from '../../../store/authStore';
import { SCREEN_HEIGHT } from '../../../styles/responsive';
import Logo from '../../../components/Login_image';

const Resetpswd = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { token = '' } = route.params || {};
  const { resetPassword } = useAuthStore();

  const [formData, setFormData] = useState({ newPassword: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return () => {
      setFormData({ newPassword: '', confirmPassword: '' });
      setError('');
      setLoading(false);
    };
  }, []);

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const isValidPassword = () => {
    return (
      formData.newPassword !== '' &&
      formData.confirmPassword !== '' &&
      formData.newPassword === formData.confirmPassword
    );
  };

  const handleReset = async () => {
    if (!token) {
      setError('Invalid or expired token');
      return;
    }

    if (!isValidPassword()) {
      setError('New password and Confirm Password do not match');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await resetPassword({
        token,
        newPassword: formData.newPassword,
        confirmPassword: formData.confirmPassword, // Added confirmPassword
      });

      if (response.success) {
        Alert.alert('Success', 'Password reset successfully!', [
          {
            text: 'OK',
            onPress: () => {
              setFormData({ newPassword: '', confirmPassword: '' });
              setError('');
              navigation.replace('Tabs');
            },
          },
        ]);
      } else {
        setError(response.error || 'Failed to reset password');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Logo/>
   
    <View style={styles.container}>
     

      <View style={styles.formWrapper}>
        <Text style={styles.heading}>Set a New Password</Text>
        <Text style={styles.subText}>
          Create a new password. Make sure it’s different from your previous ones for better security.
        </Text>

        {/* New Password Input */}
        <View style={styles.inputWrapper}>
          <FloatingLabelInput
            label="New Password"
            value={formData.newPassword}
            secureTextEntry={!showPassword}
            onChangeText={(val) => handleChange('newPassword', val)}
            containerStyle={styles.inputContainer}
            inputStyle={styles.input}
            height={40}
          />
          <TouchableOpacity
            style={styles.icon}
            onPress={() => setShowPassword(!showPassword)}
          >
            <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={20} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Confirm Password Input */}
        <View style={styles.inputWrapper}>
          <FloatingLabelInput
            label="Confirm Password"
            value={formData.confirmPassword}
            secureTextEntry={!showConfirmPassword}
            onChangeText={(val) => handleChange('confirmPassword', val)}
            containerStyle={styles.inputContainer}
            inputStyle={styles.input}
            height={40}
          />
          <TouchableOpacity
            style={styles.icon}
            onPress={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <Ionicons name={showConfirmPassword ? 'eye-off' : 'eye'} size={20} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Error Message */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {/* Submit Button */}
        <TouchableOpacity style={styles.button} onPress={handleReset} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={buttonText}>Update Password</Text>}
        </TouchableOpacity>
      </View>
    </View>
     </>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    ...container,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingHorizontal: 0,
    paddingTop: SCREEN_HEIGHT * 0.1,
  },
  formWrapper: {
    width: '90%',
    padding: SPACING.lg,
    alignItems: 'center',
  },
  heading: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 10, textAlign: 'center' },
  subText: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: SPACING.lg, lineHeight: 20 },
  inputWrapper: { position: 'relative', width: '100%', marginBottom: SPACING.md },
  input: { fontSize: 16, color: '#333' },
  icon: { position: 'absolute', right: 15, top: 20, zIndex: 1 },
  errorText: { color: 'red', fontSize: 14, marginBottom: SPACING.md, textAlign: 'center' },
  button: { backgroundColor: COLORS.primary || '#FFB729', paddingVertical: 12, marginTop: 20, borderRadius: 10, width: '60%', alignItems: 'center', elevation: 3 },
});

export default Resetpswd;
