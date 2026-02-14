import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import FloatingLabelInput from '../../../components/FloatInput';
import Header from '../../../components/Header/Header';
import Backbtn from '../../../components/Backbtn';
import {
  container,
  BORDER_RADIUS,
  SPACING,
  buttonPrimary,
  buttonText,
} from '../../../styles/globals';
import { useProfile } from '../../../hooks/useProfile';
import { useContactStore } from '../../../store/ContactUsStore';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const ContactUs = () => {
  const { profile, isLoading } = useProfile();
  const { contactUs, loading, message: backendMessage, error: backendError } = useContactStore();

  const [message, setMessage] = useState('');
  const [messageTouched, setMessageTouched] = useState(false);
  const [messageError, setMessageError] = useState('');

  const scrollRef = useRef();

  // Validate message input
  const validateMessage = (text) => {
    if (text.trim().length < 10) {
      setMessageError('Message must be at least 10 characters.');
      return false;
    }
    setMessageError('');
    return true;
  };

  const handleSubmit = () => {
    setMessageTouched(true);
    if (!validateMessage(message)) return;

    if (!profile) return;

    const payload = {
      firstName: profile.firstName,
      lastName: profile.lastName,
      email: profile.email,
      mobileNumber: profile.mobile,
      message: message.trim(),
    };

    contactUs(payload)
      .then(() => {
        setMessage('');
        setMessageTouched(false);
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      })
      .catch(() => {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      });
  };

  // Auto-clear backend messages after 3 seconds
  useEffect(() => {
    let timer;
    if (backendMessage || backendError) {
      timer = setTimeout(() => {
        contactUs.setState({ message: '', error: '' }); // clear messages
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [backendMessage, backendError]);

  if (isLoading || loading) {
    return <ActivityIndicator size="large" style={{ marginVertical: 20 }} />;
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <Header />
      <KeyboardAwareScrollView
        ref={scrollRef}
        contentContainerStyle={[container, { paddingTop: 20, paddingBottom: SPACING.lg }]}
        keyboardShouldPersistTaps="handled"
        enableOnAndroid={true}
        extraHeight={150}
        showsVerticalScrollIndicator={false}
      >
        <Backbtn />
        <Text style={styles.title}>Contact Us</Text>

        <View style={styles.imagecol}>
          <Image
            source={require('../../../assets/images/contactus.png')}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <ScrollView style={{ paddingBottom: 200 }} ref={scrollRef}>
          {/* Name */}
          <FloatingLabelInput
            label="Name"
            value={`${profile?.firstName || ''} ${profile?.lastName || ''}`}
            style={styles.input}
            editable={false}
          />

          {/* Email */}
          <FloatingLabelInput
            label="Email"
            value={profile?.email || ''}
            style={styles.input}
            keyboardType="email-address"
            editable={false}
          />

          {/* Message */}
          <FloatingLabelInput
            label="Message"
            value={message}
            onChangeText={(text) => {
              setMessage(text);
              if (messageTouched) validateMessage(text);
            }}
            onBlur={() => setMessageTouched(true)}
            style={[styles.input, styles.textarea]}
            multiline
            numberOfLines={4}
            height={80}
            onFocus={() => scrollRef.current?.scrollToEnd({ animated: true })}
          />

          {/* Validation error */}
          {messageTouched && messageError ? (
            <Text style={styles.errorText}>{messageError}</Text>
          ) : null}

          {/* Backend success/error message */}
          {backendMessage ? (
            <Text style={[styles.backendMessage, { color: 'green' }]}>{backendMessage}</Text>
          ) : null}
          {backendError ? (
            <Text style={[styles.backendMessage, { color: 'red' }]}>{backendError}</Text>
          ) : null}

          {/* Submit Button */}
          <View style={styles.buttonWrapper}>
            <TouchableOpacity onPress={handleSubmit} style={styles.buttonContainer}>
              <Text style={buttonText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAwareScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  imagecol: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 200,
    height: 150,
    marginBottom: SPACING.md,
  },
  input: {
    marginBottom: SPACING.md,
  },
  textarea: {
    textAlignVertical: 'top',
    padding: SPACING.sm,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: BORDER_RADIUS.sm,
  },
  buttonWrapper: {
    marginTop: 0,
    alignItems: 'center',
  },
  buttonContainer: {
    ...buttonPrimary,
    paddingVertical: 10,
    borderWidth: 0,
    width: '60%',
    textAlign: 'center',
  },
  backendMessage: {
    textAlign: 'center',
    marginBottom: SPACING.md,
    fontSize: 16,
  },
  errorText: {
    color: 'red',
    marginBottom: SPACING.md,
    marginLeft: SPACING.sm,
  },
});

export default ContactUs;
