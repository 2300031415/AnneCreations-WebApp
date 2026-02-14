import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosClient from '../services/axiosClient';

const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      cartCount: 0,
      subtotal: 0,
      isLoading: false,     // for fetching cart
      cartLoading: false,   // for add/remove actions
      error: null,

      // Fetch cart items from backend
      getCartItems: async () => {
        try {
          set({ isLoading: true, error: null });
          const res = await axiosClient.get('/api/cart');
          const { items = [], subtotal = 0 } = res.data;

          const cartCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

          set({
            cart: items,
            cartCount,
            subtotal,
            isLoading: false,
          });

          return { items, subtotal, cartCount };
        } catch (error) {
          console.error('❌ Failed to fetch cart:', error?.response?.data || error.message);
          set({ isLoading: false, error: error.message });
          throw error;
        }
      },

      // Add item to cart
      addItemToCart: async (cartBody) => {
        set({ cartLoading: true, error: null }); // start loading
        try {
          const { productId, selectedOptions } = cartBody;

          if (!Array.isArray(selectedOptions) || !selectedOptions.length) {
            throw new Error('Please select at least one option to add to cart');
          }

          await axiosClient.post('/api/cart/add', { productId, options: selectedOptions });

          // Refresh cart data after adding
          await get().getCartItems();

          set({ cartLoading: false }); // stop loading
          return true;
        } catch (error) {
          set({ cartLoading: false });
          throw error;
        }
      },

      // Remove item from cart
      removeFromCart: async (productId) => {
        set({ cartLoading: true, error: null }); // start loading
        try {
          await axiosClient.delete(`/api/cart/remove/${productId}`);

          // Refresh cart data after removal
          await get().getCartItems();

          set({ cartLoading: false }); // stop loading
        } catch (error) {
          console.error('❌ Failed to remove from cart:', error?.response?.data || error.message);
          set({ cartLoading: false });
          throw error;
        }
      },

      // Clear cart (use this when user logs out)
      clearCart: () => set({ cart: [], cartCount: 0, subtotal: 0, error: null, isLoading: false, cartLoading: false }),
    }),
    {
      name: 'cart-storage-v3',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useCartStore;
