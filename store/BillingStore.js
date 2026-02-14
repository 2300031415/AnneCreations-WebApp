import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import axios from "axios";
import axiosClient from "../services/axiosClient";
import { API_URL } from "../config/constants";
import { asyncStorage } from "../utils/asyncstore";

export const useBillingStore = create(
  persist(
    (set, get) => ({
      response: null,
      loading: false,
      error: null,
      addresses: [],
      billingAddresses: [],
      zones: [],
      countries: [],
      selectedBillingAddress: null,

      // -------------------------
      // CRUD: Customer Addresses
      // -------------------------

      fetchAddresses: async () => {
        set({ loading: true, error: null });
        try {
          const res = await axiosClient.get("/api/customers/addresses");
          set({
            addresses: res.data,
            billingAddresses: res.data,
            loading: false,
          });
          return res.data;
        } catch (err) {
          const errorMsg = err.response?.data?.message || "Failed to fetch addresses";
          set({ error: errorMsg, loading: false });
          throw err;
        }
      },

      addAddress: async (formData) => {
        set({ loading: true, error: null });
        try {
          const res = await axiosClient.post("/api/customers/addresses", {
            firstName: formData.firstName,
            lastName: formData.lastName,
            company: formData.company,
            addressLine1: formData.addressLine1,
            addressLine2: formData.addressLine2,
            city: formData.city,
            postcode: formData.postcode,
            country: formData.country, 
            zone: formData.zone,
            preferedBillingAddress: formData.preferedBillingAddress || false,
          });

          const updatedAddresses = [...get().addresses, res.data.data];
          set({
            addresses: updatedAddresses,
            billingAddresses: updatedAddresses,
            response: res.data,
            loading: false,
            error: null,
          });

          return res.data;
        } catch (err) {
          const errorMsg = err.response?.data?.message || "Failed to add address";
          set({ error: errorMsg, loading: false });
          throw err;
        }
      },

      fetchZones: async (countryId) => {
        set({ loading: true, error: null });
        try {
          const res = await axios.get(`${API_URL}/api/zones`, { params: { countryId } });
          set({ zones: res.data.data, loading: false });
        } catch (err) {
          const errorMsg = err.response?.data?.message || "Failed to fetch zones";
          set({ error: errorMsg, loading: false });
          throw err;
        }
      },

      fetchCountries: async () => {
        set({ loading: true, error: null });
        try {
          const res = await axios.get(`${API_URL}/api/countries`);
          // map to { label, value } for SelectInput
          
          set({ countries:res.data.data, loading: false });
        } catch (err) {
          const errorMsg = err.response?.data?.message || "Failed to fetch countries";
          set({ error: errorMsg, loading: false });
          throw err;
        }
      },
       updateAddress: async (addressId, formData) => {
        set({ loading: true, error: null });
        try {
          const res = await axiosClient.put(
            `/api/customers/addresses/${addressId}`,
            {
              firstName: formData.firstName,
              lastName: formData.lastName,
              company: formData.company,
              addressLine1: formData.addressLine1,
              addressLine2: formData.addressLine2,
              city: formData.city,
              postcode: formData.postcode,
              country: formData.country,
              zone: formData.zone,
              preferedBillingAddress: formData.preferedBillingAddress,
            }
          );

          // update local state
          const updated = get().addresses.map((addr) =>
            addr.id === addressId ? res.data.data : addr
          );

          set({
            addresses: updated,
            response: res.data,
            loading: false,
            error: null,
          });

          return res.data;
        } catch (err) {
          const errorMsg =
            err.response?.data?.message || "Failed to update address";
          set({ error: errorMsg, loading: false });
          throw err;
        }
      },

      // ✅ Delete an address
      deleteAddress: async (addressId) => {
        
        set({ loading: true, error: null });
        try {
          await axiosClient.delete(`/api/customers/addresses/${addressId}`);

          // remove from local state
          const filtered = get().addresses.filter(
            (addr) => addr._id !== addressId
          );

          set({
            addresses: filtered,
            loading: false,
            error: null,
          });

          return true;
        } catch (err) {
          const errorMsg =
            err.response?.data?.message || "Failed to delete address";
          set({ error: errorMsg, loading: false });
          throw err;
        }
      },
      setSelectedBillingAddress: (id) => set({ selectedBillingAddress: id }),

      clearBilling: () =>
        set({ response: null, error: null, addresses: [], zones: [], countries: [], selectedBillingAddress: null }),
    }),
    {
      name: "billing-storage",
      storage: createJSONStorage(() => asyncStorage), // ✅ Use asyncStorage for persistence
    }
  )
);
