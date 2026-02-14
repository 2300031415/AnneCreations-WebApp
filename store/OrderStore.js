import { create } from 'zustand';
import axiosClient from '../services/axiosClient';

export const useOrderStore = create((set, get) => ({
  orders: [],
  totalOrders: 0,
  currentPage: 1,
  totalPages: 1,
  isLoading: false,
  error: null,

  fetchOrders: async (page = 1) => {
    set({ isLoading: true, error: null });

    try {
      const response = await axiosClient.get(`/api/orders?page=${page}`);
      const { data, pagination } = response.data;

      set((state) => ({
        orders: page === 1 
          ? data || [] 
          : [...state.orders, ...(data || [])], // ✅ append for lazy load
        totalOrders: pagination?.total || data.length,
        totalPages: pagination?.pages || 1,
        currentPage: pagination?.page || page,
        error: null,
        isLoading: false,
      }));
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error.message;

      set({ isLoading: false, error: errorMsg });
    }
  },

  // Reset order store state
  resetOrderStore: () => set({ 
    orders: [], 
    totalOrders: 0, 
    currentPage: 1, 
    totalPages: 1, 
    isLoading: false, 
    error: null 
  }),
}));
