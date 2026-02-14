import { create } from 'zustand';

import axiosClient from '../services/axiosClient';

export const useContactStore = create((set) => ({
  loading: false,
  error: null,
  message: null,
  responseData: null, // store backend response details

  // Action: send contact form
  contactUs: async (formData) => {
    try {
      set({ loading: true, error: null });

      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        mobileNumber: formData.mobileNumber,
        message: formData.message,
      };

      const res = await axiosClient.post(`/api/contact`, payload);

      set({
        loading: false,
        message: res.data.message,
        responseData: res.data.data,
      });

      // Auto-clear messages after 3 seconds
      setTimeout(() => {
        set({ message: null, error: null });
      }, 3000);

      return res.data;
    } catch (err) {
      set({
        loading: false,
        error: err.response?.data?.message || err.message,
      });

      // Auto-clear error after 3 seconds
      setTimeout(() => {
        set({ error: null });
      }, 3000);

      throw err;
    }
  },

  // Reset contact store state
  resetContactStore: () => set({ 
    loading: false, 
    error: null, 
    message: null, 
    responseData: null 
  }),
}));
