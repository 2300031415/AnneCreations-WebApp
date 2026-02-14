import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PropTypes from 'prop-types';

import Header from '../../../components/Header/Header';
import Backbtn from '../../../components/Backbtn';
import Button from '../../../components/Button';
import { COLORS, container, SPACING } from '../../../styles/globals';
import { useAuthStore } from '../../../store/authStore';
import FloatingLabelInput from '../../../components/FloatInput';

// ✅ Password Input wrapper using FloatingLabelInput
const PasswordInput = ({ label, value, onChangeText, isVisible, onToggleVisibility }) => (
  <View style={styles.inputWrapper}>
    <FloatingLabelInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={!isVisible}
    />
    <TouchableOpacity onPress={onToggleVisibility} style={styles.icon}>
      <Ionicons name={isVisible ? 'eye-off' : 'eye'} size={22} color="#333" />
    </TouchableOpacity>
  </View>
);

PasswordInput.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChangeText: PropTypes.func.isRequired,
  isVisible: PropTypes.bool.isRequired,
  onToggleVisibility: PropTypes.func.isRequired,
};

// ✅ Main screen
const NewPassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ✅ Only subscribe to the action to avoid loops
  const changePassword = useAuthStore((state) => state.changePassword);

  // Local state for loading and error
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpdatePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'All fields are required.');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });

      setIsLoading(false);

      if (result.success) {
        Alert.alert('Success', result.message || 'Password updated successfully.');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setError(result.error || 'Failed to update password');
       
      }
    } catch (err) {
      setIsLoading(false);
      setError(err.message || 'Something went wrong');

    }
  };

  return (
    <>
      <Header />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={container}>
            <Backbtn />
            <View style={styles.header}>
              <Text style={styles.title}>Change Password</Text>
            </View>

            {/* Current Password */}
            <PasswordInput
              label="Current Password"
              value={currentPassword}
              onChangeText={(text) => {
                setCurrentPassword(text);
                if (error) setError(null); // Clear error on input
              }}
              isVisible={showCurrentPassword}
              onToggleVisibility={() => setShowCurrentPassword(!showCurrentPassword)}
            />

            {/* New Password */}
            <PasswordInput
              label="New Password"
              value={newPassword}
              onChangeText={(text) => {
                setNewPassword(text);
                if (error) setError(null);
              }}
              isVisible={showNewPassword}
              onToggleVisibility={() => setShowNewPassword(!showNewPassword)}
            />

            {/* Confirm Password */}
            <PasswordInput
              label="Confirm New Password"
              value={confirmPassword}
              onChangeText={(text) => {
                setConfirmPassword(text);
                if (error) setError(null);
              }}
              isVisible={showConfirmPassword}
              onToggleVisibility={() => setShowConfirmPassword(!showConfirmPassword)}
            />

            {/* Error Message */}
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            {/* Submit Button */}
            {isLoading ? (
              <ActivityIndicator color={COLORS.primary} size="large" style={{ marginTop: 10 }} />
            ) : (
              <Button title="Update Password" onPress={handleUpdatePassword} />
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};

// ✅ Styles
const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#fff',
    paddingTop: SPACING.lg,
  },
  header: {
    marginBottom: SPACING.lg,
    marginTop: SPACING.lg / 2,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  inputWrapper: {
    position: 'relative',
    
  },
  icon: {
    position: 'absolute',
    right: 12,
    top: 20,
    zIndex: 1,
  },
  buttonWrapper: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 10,
    marginTop: -10,
  },
});

export default NewPassword;
