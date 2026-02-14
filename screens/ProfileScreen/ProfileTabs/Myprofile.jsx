import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, Alert, ActivityIndicator, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import Floatinput from '../../../components/FloatInput';
import Button from '../../../components/Button';
import Header from '../../../components/Header/Header';
import Backbtn from '../../../components/Backbtn';
import { container, SPACING } from '../../../styles/globals';
import { useAuthStore } from '../../../store/authStore';
import { useProfile } from '../../../hooks/useProfile';

const MyProfile = () => {
  const { updateProfile } = useAuthStore();
  const { profile, isLoading, refetchProfile } = useProfile();

  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: '',
  });

  // Populate state when profile loads or changes
  useEffect(() => {
    if (profile) {
      setUserData({
        firstName: profile.firstName || '',
        lastName: profile.lastName || '',
        email: profile.email || '',
        mobile: profile.mobile || '',
      });
    }
  }, [profile]);

  const handleChange = (key, value) => {
    setUserData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleUpdateProfile = async () => {
    const { firstName, lastName, email, mobile } = userData;

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !mobile.trim()) {
      Alert.alert('Error', 'Please fill out all fields.');
      return;
    }

    const result = await updateProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      mobile: mobile.trim(),
      newsletter: true,
    });

    if (result.success) {
      Alert.alert('Success', 'Profile updated successfully!');

      // Immediately update local state to reflect changes
      setUserData({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email,
        mobile: mobile.trim(),
      });

      // Optional: refetch profile from server to ensure consistency
      if (refetchProfile) refetchProfile();
    } else {
      Alert.alert('Error', result.error || 'Failed to update profile');
    }
  };

  if (isLoading) {
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;
  }

  return (
    <>
      <Header />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView contentContainerStyle={[container, { paddingTop: 20, paddingBottom: SPACING.lg+80 }]}>
          <Backbtn />

          <View style={styles.header}>
            <Text style={styles.title}>My Profile</Text>
            <Image
              source={
                profile?.image
                  ? { uri: profile.image }
                  : require('../../../assets/images/profile.png')
              }
              style={styles.profileImage}
            />
          </View>

          <Floatinput
            label="First Name"
            value={userData.firstName}
            onChangeText={(text) => handleChange('firstName', text)}
           
          />

          <Floatinput
            label="Last Name"
            value={userData.lastName}
            onChangeText={(text) => handleChange('lastName', text)}
          />

          <Floatinput
            label="Email"
            value={userData.email}
            editable={false}
            keyboardType="email-address"
            
          />

          <Floatinput
            label="Mobile Number"
            value={userData.mobile}
            onChangeText={(text) => handleChange('mobile', text)}
            keyboardType="phone-pad"
            editable={false} 
          />

          <View style={styles.buttonContainer}>
            <Button title="Update Profile" onPress={handleUpdateProfile} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop:0,
  },
});

export default MyProfile;
