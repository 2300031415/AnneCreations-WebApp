import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axiosClient from "../services/axiosClient";

export const useCheckoutStore = create(
  persist(
    (set) => ({
      orderId: null, // store billing/checkout response
      checkoutStatus: null, // store order status
      loading: false,
      coupon:null,
      autoCouponData:null,
      manualCouponApplied: false,
      error: null,
      couponDetails:null,
      applyCouponError:null,
     

      // ✅ Start checkout
      startCheckout: async () => {
      
        // if (!billingData) {
        //   set({ error: "Billing data is required" });
        //   return;
        // }

        set({ loading: true, error: null });

        try {
          const payload = {
            // languageId: billingData.languageId || "en",
            // paymentFirstName:
            //   billingData.paymentFirstName || billingData.firstName || "",
            // paymentLastName:
            //   billingData.paymentLastName || billingData.lastName || "",
            // paymentCompany:
            //   billingData.paymentCompany || billingData.company || "",
            // paymentAddress1:
            //   billingData.paymentAddress1 || billingData.addressLine1 || "",
            // paymentAddress2:
            //   billingData.paymentAddress2 || billingData.addressLine2 || "",
            // paymentCity: billingData.paymentCity || billingData.city || "",
            // paymentPostcode:
            //   billingData.paymentPostcode || billingData.postcode || "",

            paymentCountry:"India",

            // paymentZone:
            
            //   billingData.paymentZone?.name ||
             
            //   billingData.zone?.name ||
             
            //   "",

            // paymentAddressFormat:
            //   billingData.paymentAddressFormat ||
            //   billingData.addressFormat ||
            //   "",

          };

          const res = await axiosClient.post(`/api/checkout/start`, payload);
         
          set({ orderId: res.data.data.orderId, loading: false });
          return res.data;
        } catch (err) {
          console.log(err)
          const message =
            err.response?.data?.message || "Checkout start failed";
          set({ error: message, loading: false });
          throw new Error(message);
        }
      },

      // ✅ Apply coupon
   applyCoupon: async ({ orderId, couponCode }) => {
  set({ loading: true, error: null });
  try {
    const res = await axiosClient.post(`/api/coupons/apply-coupon`, {
      orderId,
      code: couponCode,
    });

    set({ coupon: res.data.calculation, loading: false });
    return res.data; // success
  } catch (err) {
    const message = err.response?.data?.message || "Failed to apply coupon";
    set({ applyCouponError: message, loading: false });
    throw new Error(message); // <-- throw error so caller can catch
  }
}
,
 autoApplyCoupon: async (orderId) => {

  
  // Start loading and clear previous errors
  set({ loading: true, error: null });

  try {
    
    // Make API call to auto-apply coupon
    const res = await axiosClient.get(`/api/coupons/auto-apply/${orderId}`);
   

    // Update store with coupon data and stop loading
    set({ 
      autoCouponData: res.data, 
      couponDetails: res.data.coupon, 
      loading: false 
    });
    
    return res.data;
  } catch (err) {
    console.error("Error applying auto coupon:", err);
 

    // Update store with error and stop loading
    set({ applyCouponError: err.response?.data?.message || "Auto coupon not available", loading: false });
    return null;
  }
},

      // ✅ Fetch checkout status
      fetchCheckoutStatus: async (id) => {
        set({ loading: true, error: null });
        try {
          const res = await axiosClient.get(`/api/checkout/${id}/status`);
          set({ checkoutStatus: res.data.data, loading: false });
          return res.data;
        } catch (err) {
          console.error("Failed to fetch checkout status:", err);
          const message =
            err.response?.data?.message || "Failed to fetch checkout status";
          set({ error: message, loading: false });
          throw new Error(message);
        }
      },

      // ✅ Cancel checkout
      cancelCheckout: async (id) => {
        if (!id) {
          set({ error: "Order ID is required to cancel checkout" });
          return;
        }
        set({ loading: true, error: null });
        try {
          const res = await axiosClient.delete(`/api/checkout/${id}/cancel`);
          // Clear state after cancel
          set({ coupon:null, checkoutStatus: null, loading: false });
          return res.data;
        } catch (err) {
          console.error("Cancel checkout error:", err);
          const message =
            err.response?.data?.message || "Failed to cancel checkout";
          set({ error: message, loading: false });
          throw new Error(message);
        }
      },

    resetCoupon: () => set({ coupon: null, applyCouponError: null }),
    

      // ✅ Clear checkout state
      clearCheckout: () =>
        set({
          CheckoutData: null,
          checkoutStatus: null,
          autoCouponData:null,
          coupon:null,
          error: null,
          loading: false,
        }),
    }),
    {
      name: "checkout-storage", // persisted key
      storage: createJSONStorage(() => AsyncStorage), // ✅ React Native storage
    }
  )
);
