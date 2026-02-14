import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SCREEN_WIDTH } from '../../styles/responsive';
import { COLORS, SPACING, BORDER_RADIUS } from '../../styles/globals';
import { useCheckoutStore } from '../../store/CheckoutStore';
import { useNavigation } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native';
const CartFooter = ({ total }) => {
  const startCheckout = useCheckoutStore((state) => state.startCheckout);
  const loading = useCheckoutStore((state) => state.loading);
  const error = useCheckoutStore((state) => state.error);
  const navigation = useNavigation();

  const handleCheckout = async () => {
    try {
      await startCheckout(); // wait for the async call
      navigation.dispatch(
  CommonActions.reset({
    index: 0,
    routes: [{ name: 'CheckoutScreen' }],
  })
);

    } catch (err) {
      Alert.alert('Error', error || 'Something went wrong during checkout');
    }
  };

  return (
    <View style={styles.footer}>
      <Text style={styles.totalText}>Total: ₹{total}</Text>

      <TouchableOpacity
        style={[styles.checkoutButton, loading && styles.disabledButton]}
        onPress={handleCheckout}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator size="small" color={COLORS.accent} />
        ) : (
          <Text style={styles.checkoutButtonText}>CheckOut</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#FFECC5',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  totalText: {
    fontSize: SCREEN_WIDTH * 0.045,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  checkoutButton: {
    paddingVertical: SPACING.sm * 1.2,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
  },
  checkoutButtonText: {
    color: COLORS.accent,
    fontWeight: 'bold',
    fontSize: SCREEN_WIDTH * 0.04,
  },
  disabledButton: {
    opacity: 0.7,
  },
});

export default CartFooter;
