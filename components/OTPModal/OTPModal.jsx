import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { COLORS, SPACING } from '../../styles/globals';
import Button from '../Button';
import { useAuthStore } from '../../store/authStore';
import { useNavigation } from '@react-navigation/native';

const OTPModal = ({ visible, onClose, mobileNumber, formData,  }) => {
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const sendOtp = useAuthStore((state) => state.sendOtp);
  const register = useAuthStore((state) => state.register);
  const error = useAuthStore((state) => state.error);
  const navigation = useNavigation();

  // 🔹 Reset modal state when it opens/closes
  useEffect(() => {
    if (!visible) {
      setOtp('');
      setMessage('');
      setLoading(false);
      setResending(false);
    }
  }, [visible]);

  // --- Resend OTP ---
  const handleResendOtp = async () => {
    setResending(true);
    setMessage('');
    try {
      const res = await sendOtp(mobileNumber);
      if (res?.success) {
        setMessage('OTP resent successfully!');
      } else {
        setMessage(res?.error || 'Failed to resend OTP.');
      }
    } catch (err) {
      console.error(err);
      setMessage(err?.message || error || 'Error resending OTP.');
    } finally {
      setResending(false);
    }
  };

  // ✅ Verify & Register
  const handleVerifyAndRegister = async () => {
    if (!otp || otp.length !== 6) {
      setMessage('Please enter a valid 6-digit OTP');
      return;
    }
    setLoading(true);
    setMessage('');

    try {
      const registrationData = { ...formData, otp };
      const result = await register(registrationData);

      if (result?.success) {
        setMessage('🎉 Registration successful!');
        setTimeout(() => {
          setOtp('');
          setMessage('');
          onClose(); // close modal
          navigation.navigate('Layout'); // navigate to layout
        }, 800);
      } else {
        setMessage(result?.error || 'OTP verification or registration failed.');
      }
    } catch (err) {
      console.error(err);
      setMessage(err?.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Enter OTP</Text>
          <Text style={styles.subText}>A 6-digit code has been sent to your mobile.</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter OTP"
            keyboardType="number-pad"
            maxLength={6}
            value={otp}
            onChangeText={setOtp}
            editable={!loading}
          />

          {message ? (
            <Text
              style={{
                color: message.toLowerCase().includes('success') ? 'green' : 'red',
                marginBottom: SPACING.sm,
              }}
            >
              {message}
            </Text>
          ) : null}

          {/* ✅ Loading indicator on button */}
          <View style={{ width: '100%' }}>
            {loading ? (
              <View style={styles.loadingButton}>
                <ActivityIndicator size="small" color="#fff" />
                <Text style={styles.loadingText}>Verifying...</Text>
              </View>
            ) : (
              <Button title="Verify & Register" onPress={handleVerifyAndRegister} />
            )}
          </View>

          {/* Resend OTP section */}
          <TouchableOpacity
            onPress={handleResendOtp}
            style={styles.resend}
            disabled={resending || loading}
          >
            {resending ? (
              <ActivityIndicator size="small" color={COLORS.primary} />
            ) : (
              <Text style={styles.resendText}>Resend Code</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose} style={styles.close} disabled={loading}>
            <Text style={styles.closeText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: 10,
    width: '85%',
    alignItems: 'center',
  },
  title: { fontSize: 18, fontWeight: 'bold', color: COLORS.primary, marginBottom: SPACING.sm },
  subText: { fontSize: 14, color: COLORS.secondary, textAlign: 'center', marginBottom: SPACING.md },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.secondary,
    borderRadius: 5,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    textAlign: 'center',
    fontSize: 16,
  },
  resend: { marginTop: SPACING.sm },
  resendText: { color: COLORS.primary, textDecorationLine: 'underline' },
  close: { marginTop: SPACING.md },
  closeText: { color: COLORS.danger },
  loadingButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 6,
    width: '100%',
  },
  loadingText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '500',
    fontSize: 15,
  },
});

export default OTPModal;
