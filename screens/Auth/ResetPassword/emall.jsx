import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FloatingLabelInput from '../../../components/FloatInput';
import Backbtn from '../../../components/Backbtn';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  container,
  buttonText,
} from '../../../styles/globals';
import Button from '../../../components/Button';
import { useAuthStore } from '../../../store/authStore';
import { SCREEN_HEIGHT } from '../../../styles/responsive';
import Logo from '../../../components/Login_image';
const Emall = () => {
  const navigation = useNavigation();
  const { forgotPassword } = useAuthStore();
  const [form, setForm] = useState({ email: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError('');
  };

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    if (!form.email.trim()) {
      setError('Email is required.');
      return;
    }

    if (!validateEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setLoading(true);

    // Call the forgotPassword function from your store
    const response = await forgotPassword(form.email);
    setLoading(false);

    if (response.success) {
      Alert.alert(
        'Success',
        'Password reset email sent successfully. Please check your email.'
      );
      // Navigate to OTP screen if needed
      // navigation.navigate('OTP', { email: form.email });
    } else {
      Alert.alert('Error', response.error || 'Something went wrong.');
    }
  };

  return (
    <>
    <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Backbtn />
      </TouchableOpacity>
  <Logo/>
    <View style={styles.container}>
      
    <Text style={{color:COLORS.secondary,fontWeight:"bold"}}>Forgot Passsword</Text>
      {/* Back Button */}
     

      {/* Form Box */}
      <View style={styles.box}>
        <Text style={styles.message}>
          To reset the password, enter your email
        </Text>

        <FloatingLabelInput
          label="Email"
          value={form.email}
          onChangeText={(value) => handleInputChange('email', value)}
          keyboardType="email-address"
          containerStyle={styles.inputContainer}
        />

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Button
          title={loading ? 'Sending...' : 'Submit'}
          onPress={handleSubmit}
          disabled={loading}
        />
      </View>
    </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    ...container,
    paddingTop:SCREEN_HEIGHT*0.1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 0,
  
    alignItems: 'center',
  },
  image: {
    width: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 30,
    zIndex: 10,
    opacity: 0.5,
  },
  box: {
    width: '100%',
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    alignItems: 'center',
  },
  message: {
    marginBottom: SPACING.md,
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: 'center',
  },
  errorText: {
    color: 'red',
    marginTop: 8,
    textAlign: 'center',
    fontSize: 13,
  },
});

export default Emall;
