import { create } from 'zustand';
import axios from 'axios';

import { API_URL } from '../config/constants';
import { chunkArray } from '../utils/chunkarray';
import { delay } from '../utils/delay';
import axiosClient from '../services/axiosClient';
export const useCategoryStore = create((set, get) => ({
  categories: [],
  products: {
    data: [],
    pagination: {},
    totalProducts: 0, // ✅ added total product count
  },

  isCategoriesLoading: false,
  isProductsLoading: false,
  error: null,

  // -------------------------------
  // Fetch all categories
  // -------------------------------
  fetchCategories: async () => {
    set({ isCategoriesLoading: true, error: null });
    try {
      const response = await axiosClient.get(`/api/categories`);
      // Normalize and sort categories and their subcategories alphabetically
      const rawCategories = Array.isArray(response.data.data) ? response.data.data : [];
      const normalizeSubcategories = (sub) => {
        if (!Array.isArray(sub)) return [];
        // if sub items are objects with a name field, sort by name
        if (sub.length > 0 && typeof sub[0] === 'object') {
          return [...sub]
            .filter((s) => s && (s.name || s.label))
            .sort((a, b) => ( (a.name || a.label) || '' ).localeCompare((b.name || b.label) || ''));
        }
        // otherwise assume array of strings
        return [...new Set(sub.filter(Boolean))].sort((a, b) => a.localeCompare(b));
      };

      const categories = rawCategories
        .map((cat) => ({
          ...cat,
          subcategories: normalizeSubcategories(cat.subcategories),
        }))
        .sort((a, b) => (a.name || '').localeCompare(b.name || ''));
      set({
        categories: categories,
        isCategoriesLoading: false,
      });
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error.message;
      set({ isCategoriesLoading: false, error: errorMsg });
    }
  },

  // -------------------------------
  // Fetch category products
  // -------------------------------
  fetchCategoryProducts: async (categoryId, page = 1, sort = 'price_asc', chunkSize = 1) => {
    set({ isProductsLoading: true, error: null });

    try {
      const response = await axiosClient.get(
        `/api/products/category/${categoryId}`,
        { params: { page, sort } }
      );

      let { data, pagination } = response.data;

      // ✅ Optionally chunk the data
      if (chunkSize > 1) {
        data = chunkArray(data, chunkSize); // returns array of arrays
      }

      // ✅ Extract total product count safely
      const totalProducts =
        pagination?.total ||
        pagination?.totalItems ||
        pagination?.total_products ||
        (Array.isArray(data) ? data.length : 0);

      // ✅ Append new pages instead of replacing
      set((state) => ({
        products: {
          data: page === 1 ? data : [...state.products.data, ...data],
          pagination: {
            currentPage: pagination.page ?? page,
            totalPages: pagination.totalPages ?? pagination.pages ?? 1,
          },
          totalProducts, // ✅ save total count
        },
        isProductsLoading: false,
      }));
      return { data, pagination, totalProducts };
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error.message;
      set({ isProductsLoading: false, error: errorMsg });
      throw new Error(errorMsg);
    }
  },

  // Reset category store state
  resetCategoryStore: () => set({ 
    categories: [], 
    products: { data: [], pagination: {}, totalProducts: 0 }, 
    isCategoriesLoading: false, 
    isProductsLoading: false, 
    error: null 
  }),
}));
