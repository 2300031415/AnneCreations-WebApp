import { create } from 'zustand';
import axiosClient from '../services/axiosClient';

export const useSearchStore = create((set) => ({
  matchingProducts: [],
  loading: false,
  error: null,

  fetchMatchingProducts: async (searchTerm, page = 1) => {
    set({ loading: true, error: null });
    try {
      const response = await axiosClient.get(`/api/search/suggestions`, {
        params: { q: searchTerm, page },
      });
      set({ matchingProducts: response.data.products || [], loading: false });
    } catch (err) {
      set({ error: err.message || 'Error fetching products', loading: false });
    }
  },

  visualSearch: async (imageUri) => {
    set({ loading: true, error: null });
    try {
      const formData = new FormData();

      // For React Native, we need to append the file with name and type
      const filename = imageUri.split('/').pop();
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : `image`;

      formData.append('image', {
        uri: imageUri,
        name: filename,
        type,
      });

      const response = await axiosClient.post(`/api/search/visual`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      set({ matchingProducts: response.data.products || [], loading: false });
      return response.data.products;
    } catch (err) {
      set({
        error: err.response?.data?.message || err.message || 'Error uploading image',
        loading: false
      });
      return [];
    }
  },

  clearMatchingProducts: () => set({ matchingProducts: [], error: null }),
  resetSearchStore: () => set({ matchingProducts: [], loading: false, error: null }),
}));
