import { useCallback } from 'react';
import useCartStore from '../store/cartStore';

const useCart = () => {
  const {
    cart,
    cartCount,
    subtotal,
    getCartItems,
  cartLoading,
    clearCart,
    isLoading,
  } = useCartStore();

  // Fetch cart items safely
  const fetchCart = useCallback(async () => {
    await getCartItems();
  }, [getCartItems]);


  // Toggle product in cart
  const toggleCart = useCallback(
    async (item) => {
      const exists = cart.some(c => c._id === (item._id ?? item.productId));
      if (exists) {
        await removeFromCart(item._id ?? item.productId);
      } else {
        await addToCart(item, item.selectedOptions ?? []);
      }
    },
    [cart]
  );

  return {
    cart,
    cartCount,
    subtotal,
    fetchCart,
    cartLoading,
    toggleCart,
    clearCart,
    isLoading,
  };
};

export default useCart;
