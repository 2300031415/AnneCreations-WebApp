import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosClient from '../services/axiosClient';
import { generateOTPSignature } from '../utils/signatureUtils';
import { SECRET_KEY } from '../config/constants';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      loading: false, // ✅ Separate short-term loading (e.g. OTP actions)
      success: false,
      error: null,
      MobileOTP: null,

      // ✅ Token setters
      setAccessToken: (token) => set({ accessToken: token }),
      setRefreshToken: (token) => set({ refreshToken: token }),

      // --- LOGIN ---
      login: async (mobile, password) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await axiosClient.post(
            `/api/customers/login`,
            { mobile, password },
            { withCredentials: true }
          );

          set({
            user: data.customer,
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            isAuthenticated: true,
            isLoading: false,
          });

          return { success: true };
        } catch (error) {
          const errorMsg =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error.message;

          set({ isLoading: false, error: errorMsg, isAuthenticated: false });
          return { success: false, error: errorMsg };
        }
      },

      // --- REGISTER ---
      register: async (formData) => {

        console.log(formData)
        set({ isLoading: true, error: null });
        try {
          const payload = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            mobile: formData.mobile || formData.phone,
            password: formData.password,
            confirmPassword: formData.confirmPassword,
            newsletter: formData.termsAccepted,
            otp: formData.otp,
          };

          const { data } = await axiosClient.post(
            `/api/customers/register`,
            payload,
            { withCredentials: true }
          );

          set({
            user: data.customer,
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            isAuthenticated: true,
            isLoading: false,
          });

          return { success: true };
        } catch (error) {
          const errorMsg =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error.message;

          set({ isLoading: false, error: errorMsg, isAuthenticated: false });
          return { success: false, error: errorMsg };
        }
      },

      // --- SEND OTP ---
      sendOtp: async (mobile, clientSource = 'mobile') => {
        console.log("thisi mobile", mobile)
        if (!SECRET_KEY) {
          throw new Error(
            'SECRET_KEY is not defined. Check your environment variables.'
          );
        }

        set({ loading: true, error: null, success: false });

        try {
          const payload = {
            mobile,
            timestamp: Date.now(),
          };

          const signature = generateOTPSignature(payload, SECRET_KEY);

          const response = await axiosClient.post(
            `/api/customers/send-otp`,
            { ...payload },
            {
              headers: {
                'Content-Type': 'application/json',
                'X-Client-Source': clientSource,
                'X-Signature': signature,
              },
            }
          );

          set({ success: true, loading: false });
          return { success: true, data: response.data };
        } catch (err) {
          console.error('OTP send error:', err?.response?.data || err);
          const errorMsg =
            err?.response?.data?.message ||
            err?.message ||
            'Failed to send OTP';
          set({ error: errorMsg, loading: false });
          return { success: false, error: errorMsg };
        }
      },

      // --- STORE OTP ---
      storeOTP: async (otp) => {
        try {
          set({ MobileOTP: otp });
          console.log('✅ OTP stored in Zustand:', otp);
          return { success: true };
        } catch (err) {
          console.error('Failed to store OTP', err);
          return {
            success: false,
            error: err.message || 'Failed to store OTP',
          };
        }
      },

      clearOTP: () => set({ MobileOTP: null }),

      // --- LOGOUT ---
      logout: async () => {
        try {
          await axiosClient.post(`/api/customers/logout`, {}, { withCredentials: true });
        } catch (err) {
          console.warn('Logout request failed:', err?.message);
        }

        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          isLoading: false,
          loading: false,
          success: false,
          error: null,
          MobileOTP: null,
        });
      },

      // --- UPDATE PROFILE ---
      updateProfile: async (profileData) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await axiosClient.put('/api/customers/profile', {
            firstName: profileData.firstName,
            lastName: profileData.lastName,
            mobile: profileData.mobile,
            newsletter: true,
          });

          set((state) => ({
            user: { ...state.user, ...data.customer },
            isLoading: false,
          }));

          return { success: true, data: data.customer };
        } catch (error) {
          const errorMsg =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error.message ||
            'Something went wrong';

          set({ isLoading: false, error: errorMsg });
          return { success: false, error: errorMsg };
        }
      },

      // --- GET PROFILE ---
      getProfile: async () => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await axiosClient.get('/api/customers/profile');
          set({ user: data, isLoading: false });
          return { success: true, data };
        } catch (error) {
          const errorMsg =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error.message;

          set({ isLoading: false, error: errorMsg });
          return { success: false, error: errorMsg };
        }
      },

      // --- CHANGE PASSWORD ---
      changePassword: async ({ currentPassword, newPassword, confirmPassword }) => {
        set({ isLoading: true, error: null });
        try {
          const { data } = await axiosClient.post('/api/customers/change-password', {
            currentPassword,
            newPassword,
            confirmPassword,
          });

          set({ isLoading: false });
          return {
            success: true,
            message: data?.message || 'Password updated successfully!',
          };
        } catch (error) {
          const errorMsg =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error.message;

          set({ isLoading: false, error: errorMsg });
          return { success: false, error: errorMsg };
        }
      },

      // --- FORGOT PASSWORD ---
      forgotPassword: async (email) => {
        try {
          const { data } = await axiosClient.post(`/api/customers/forgot-password`, { email });
          return { success: true, data };
        } catch (error) {
          const errorMsg =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error.message;
          return { success: false, error: errorMsg };
        }
      },

      // --- RESET PASSWORD ---
      resetPassword: async (passwordData) => {
        try {
          await axiosClient.post(`/api/customers/reset-password`, {
            token: passwordData.token,
            newPassword: passwordData.newPassword,
            confirmPassword: passwordData.confirmPassword,
          });
          return { success: true };
        } catch (error) {
          const errorMsg =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error.message;
          return { success: false, error: errorMsg };
        }
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
