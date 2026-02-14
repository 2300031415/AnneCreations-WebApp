import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axiosClient from "../services/axiosClient";

export const usePaymentStore = create(
  persist(
    (set) => ({
      paymentInfo: null,
      paymentLoader: false,
      verificationResult: null, // store verify result

      // Create Payment
      createPaymentInfo: async (orderId) => {
        set({ paymentLoader: true });
        try {
          const res = await axiosClient.post("/api/checkout/payment/create", {
            orderId,
          });
          set({ paymentInfo: res.data.data });
          return res.data.data;
        } catch (err) {
          console.error("Create payment failed:", err);
          return null;
        } finally {
          set({ paymentLoader: false });
        }
      },

      // Verify Payment
      verifyPayment: async (payload) => {
     
        set({ paymentLoader: true });
        try {
          const res = await axiosClient.post("/api/checkout/payment/verify", {
            orderId: payload.orderId,
            razorpayOrderId: payload.razorpayOrderId,
            razorpayPaymentId: payload.razorpayPaymentId,
            razorpaySignature: payload.razorpaySignature,
          });
          set({ verificationResult: res.data });
          return res.data;
        } catch (err) {
          console.error("Payment verification failed:", err);
          return null;
        } finally {
          set({ paymentLoader: false });
        }
      },

      // Retry Payment
      retryPayment: async (orderId) => {
        console.log("Retrying payment for order:", orderId);
        set({ paymentLoader: true });
        try {
          const res = await axiosClient.post("/api/checkout/retry-payment", {
            orderId,
          });
          set({ paymentInfo: res.data });
          return res.data;
        } catch (err) {
          console.error("Retry payment failed:", err);
          return null;
        } finally {
          set({ paymentLoader: false });
        }
      },

      // Reset payment store state
      resetPaymentStore: () => set({ 
        paymentInfo: null, 
        paymentLoader: false, 
        verificationResult: null 
      }),
    }),
    {
      name: "payment-store",
      storage: createJSONStorage(()=>AsyncStorage), // persist with AsyncStorage for React Native
    }
  )
);
