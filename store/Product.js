import { create } from 'zustand';
import axios from 'axios';
import { API_URL } from '../config/constants';
import axiosClient from '../services/axiosClient';
export const useProductStore = create((set, get) => ({
  productDetail: null,
  products: [],
  isProductsLoading: false,
  isProductDetailLoading: false,
  error: null,

  fetchProducts: async (params = {}) => {
    set({ isProductsLoading: true, error: null });
    try {
      const res = await axiosClient.get(`/api/products`, { params });
      set({ products: res.data.data, isProductsLoading: false });
    } catch (err) {
      set({
        error: `Failed to load products: ${err.message}`,
        isProductsLoading: false,
      });
    }
  },

  fetchProductById: async (product_id) => {
    set({ isProductDetailLoading: true, error: null });
    try {
      const res = await axiosClient.get(`/api/products/${product_id}`);
      set({ productDetail: res.data, isProductDetailLoading: false });

    } catch (err) {

      set({
        error: `Failed to load product: ${err.message}`,
        isProductDetailLoading: false,
      });
    }
  },

  clearProductDetail: () => set({ productDetail: null }),

  // Reset all product state
  resetProductStore: () => set({
    productDetail: null,
    products: [],
    isProductsLoading: false,
    isProductDetailLoading: false,
    error: null
  }),
}));
