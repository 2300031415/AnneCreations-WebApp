import React, { useEffect, useRef } from 'react';
import { AppState } from 'react-native';
import useCartStore from '../store/cartStore';
const CartSyncer = () => {
  const getCartItems = useCartStore(state => state.getCartItems);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    // Initial fetch on mount
    getCartItems();

    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // App came to foreground - refresh cart
        getCartItems();
      }
      appState.current = nextAppState;
    });

    return () => subscription.remove();
  }, [getCartItems]);

  return null; // This component does not render anything
};

export default CartSyncer;
