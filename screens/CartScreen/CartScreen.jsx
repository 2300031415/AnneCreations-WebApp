import React, { useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'; // ✅ import this
import Toast from 'react-native-toast-message';
import Header from '../../components/Header/Header';
import CartItem from './CartItem';
import CartFooter from './CartFooter';
import EmptyCart from './EmptyCart';
import { COLORS, Headtitle, SPACING } from '../../styles/globals';
import useCartStore from '../../store/cartStore';
import { useRefresh } from '../../hooks/useRefresh';
import useWishlist from '../../hooks/wishlistHooks';
import useCart from '../../hooks/usecart';

const CartScreen = () => {
  const cart = useCartStore((state) => state.cart);
  const subtotal = useCartStore((state) => state.subtotal);
  const isLoading = useCartStore((state) => state.isLoading);
  const fetchCart = useCartStore((state) => state.getCartItems);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const { cartLoading } = useCart();
  const { addToWishlist } = useWishlist();

  // ✅ Pull-to-refresh
  const { refreshing, onRefresh } = useRefresh(fetchCart);

  // ✅ Initial fetch
  useEffect(() => {
    fetchCart();
  }, []);

  // ✅ Refresh cart whenever screen is focused (e.g., after navigating back)
  useFocusEffect(
    useCallback(() => {
      fetchCart();
    }, [])
  );

  const handleAddToWishlist = async (item) => {
    try {
      await addToWishlist(item);
      Toast.show({
        type: 'success',
        text1: 'Added to Wishlist',
      });
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Failed to add to Wishlist',
      });
    }
  };

  const handleRemoveFromCart = async (productId) => {
  try {
    await removeFromCart(productId);
    await fetchCart(); // ✅ refresh the cart after item is removed
    Toast.show({
      type: 'success',
      text1: 'Removed from Cart',
    });
  } catch (err) {
    Toast.show({
      type: 'error',
      text1: 'Failed to remove from Cart',
    });
  }
};


  if (cartLoading) {
    return (
      <>
        <Header />
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator color="#FFB729" size="large" />
          <Text style={{ marginTop: 12, fontSize: 16, color: COLORS.gray }}>
            Loading your cart...
          </Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Header />
      <View style={styles.container}>
        <View style={styles.mainContent}>
          <Text style={styles.title}>Cart</Text>

          {isLoading && cart.length === 0 ? (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
              <ActivityIndicator size="large" color="#FFB729" />
              <Text style={{ marginTop: 12, fontSize: 16, color: COLORS.gray }}>
                Loading cart items...
              </Text>
            </View>
          ) : cart && cart.length > 0 ? (
            <FlatList
              data={cart}
              keyExtractor={(item) => item._id || item.product._id}
              contentContainerStyle={{ paddingBottom: SPACING.lg }}
              renderItem={({ item }) => (
                <CartItem
                  item={item}
                  ToWishlist={() => handleAddToWishlist(item.product)}
                  onRemove={() => handleRemoveFromCart(item.product._id)}
                />
              )}
              showsVerticalScrollIndicator={false}
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          ) : (
            <EmptyCart />
          )}
        </View>

        {cart && cart.length > 0 && <CartFooter total={subtotal || 0} />}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  title: {
    ...Headtitle,
    marginLeft: SPACING.lg,
    marginBottom: SPACING.md,
    marginTop: 20,
  },
});

export default CartScreen;
