// useRegisterForm.js
import { useState, useCallback, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';

const nameRegex = /^[A-Za-z]+$/;

function useRegisterForm(initialValues = {}, onRegister) {
  const registerUser = useAuthStore((state) => state.register);
   const {MobileOTP}=useAuthStore()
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
  const [otpTargetField, setOtpTargetField] = useState(null);
  const [otpVisible, setOtpVisible] = useState(false);
  const [isMobileVerified, setMobileVerified] = useState(false);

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
    if (field === 'mobile') setMobileVerified(false);
  };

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

    if (!isMobileVerified) {
      setMessage('Please verify your mobile via OTP.');
      setMessageType('error');
      return false;
    }

    setMessage('');
    return true;
  };

  const sendOTP = async (field) => {
    const value = form[field];
    if (!value) return;

    try {
      setOtpTargetField(field);
      setOtpVisible(true);
    } catch (err) {
      alert('Failed to send OTP');
    }
  };

  const handleConfirmOTP = (otp) => {
    if (otp === '123456') {
      if (otpTargetField === 'mobile') setMobileVerified(true);
      setOtpVisible(false);
      setOtpTargetField(null);
    } else {
      alert('Invalid OTP. Try again.');
    }
  };

  const handleResendOTP = () => {
    if (otpTargetField) sendOTP(otpTargetField);
  };

  const handleRegister = useCallback(async () => {
    if (!validateInputs()) return;

    setLoading(true);
    const userData = { ...form, newsletter: true,MobileOTP };

    try {
      const res = await registerUser(userData);

      if (res.success) {
       
        setForm({
          firstName: '',
          lastName: '',
          mobile: '',
          email: '',
          password: '',
          confirmPassword: '',
        });
        setTouched({});
        setMobileVerified(false);
        onRegister?.(userData);
      } else {
        setMessage(res.error || 'Registration failed.');
        setMessageType('error');
      }
    } catch (error) {
      const errorMsg =
        error.response?.data?.error ||
        'Something went wrong. Please try again later.';
      setMessage(errorMsg);
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  }, [form]);

  return {
    form,
    touched,
    message,
    messageType,
    loading,
    otpVisible,
    showPassword,
    showConfirmPassword,
    isMobileVerified,
    inputRefs,
    handleInputChange,
    getFieldError,
    setShowPassword,
    setShowConfirmPassword,
    sendOTP,
    handleRegister,
    handleConfirmOTP,
    handleResendOTP,
    setOtpVisible,
  };
}

export default useRegisterForm;