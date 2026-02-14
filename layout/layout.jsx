import React from 'react';
import Toast from 'react-native-toast-message';
import useCartStore from '../store/cartStore';
import TabScreens from './TabScreens';
import CartSyncer from '../components/CartSyncer'
export default function Layout() {
  const cartCount = useCartStore((state) => state.cartCount)



  return (
    <>
      <CartSyncer />
      <TabScreens cartItemCount={cartCount || 0} />
      <Toast />
    </>
  );
}
