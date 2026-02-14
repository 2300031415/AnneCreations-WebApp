import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SCREEN_WIDTH } from '../../styles/responsive';
import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  buttonPrimary,
  buttonText,
} from '../../styles/globals';
import { API_URL } from '../../config/constants';
import { Image } from 'expo-image';
import Toast from 'react-native-toast-message';

const CartItem = ({ item, onRemove, ToWishlist, disableRemove = false }) => {
  const navigation = useNavigation();
  const [itemLoading, setItemLoading] = useState(false); // per-card loader

  // ✅ Calculate subtotal dynamically
  const calculateSubtotal = () => {
    const basePrice = item.product?.price || 0;
    const optionTotal = Array.isArray(item.options)
      ? item.options.reduce((sum, opt) => sum + (opt.price || 0), 0)
      : 0;
    const qty = item.quantity || 1;
    return (basePrice + optionTotal) * qty;
  };

  const handleRemove = async () => {
    if (disableRemove) return; // 🚫 Skip if remove is disabled

    Alert.alert(
      'Confirm Action',
      'What would you like to do with this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove from Cart',
          style: 'destructive',
          onPress: async () => {
            try {
              setItemLoading(true);
              await onRemove(item.product._id);
              Toast.show({ type: 'success', text1: 'Removed from Cart', visibilityTime: 1000, });
            } catch (err) {
              Toast.show({
                type: 'error',
                text1: 'Failed to remove from Cart',
              });
            } finally {
              setItemLoading(false);
            }
          },
        },
        {
          text: 'Add to Wishlist',
          style: 'default',
          onPress: async () => {
            try {
              setItemLoading(true);
              await ToWishlist(item.product);
              Toast.show({ type: 'success', text1: 'Added to Wishlist' , visibilityTime: 1000,});
            } catch (err) {
              Toast.show({
                type: 'error',
                text1: 'Failed to add to Wishlist',
              });
            } finally {
              setItemLoading(false);
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  const handleNavigateToProduct = () => {
    navigation.navigate('Home', {
      screen: 'ProductScreen',
      params: { product_id: item.product.productModel },
    });
  };

  return (
    <View style={styles.itemContainer}>
      {itemLoading && (
        <View style={styles.fullOverlay}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}

      <TouchableOpacity
        onPress={handleNavigateToProduct}
        disabled={itemLoading}
      >
        <Image
          source={{ uri: `${API_URL}/${item.product.image}` }}
          style={styles.itemImage}
          contentFit="contain"
        />
      </TouchableOpacity>

      <View style={styles.itemDetails}>
        <Text style={styles.itemCode}>
          {item.product.productModel || 'No Model'}
        </Text>
        <Text style={styles.itemSku}>{item.product.sku}</Text>

        <View style={{ marginTop: SPACING.xs }}>
          {Array.isArray(item.options) &&
            item.options.map((option) => (
              <View
                key={option.option._id}
                style={{ flexDirection: 'row', justifyContent: 'space-between' }}
              >
                <Text style={styles.itemAddons}>{option.option.name}</Text>
                <Text style={styles.itemAddons}>₹{option.price}</Text>
              </View>
            ))}

          {/* ✅ Dynamic subtotal */}
          <Text style={styles.itemPrice}>Subtotal: ₹{calculateSubtotal()}</Text>
        </View>

        {/* 👇 Only show Remove button if disableRemove = false */}
        {!disableRemove && (
          <TouchableOpacity
            style={[
              buttonPrimary,
              {
                width: '50%',
                marginTop: SPACING.md,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}
            onPress={handleRemove}
            disabled={itemLoading}
          >
            <Text style={buttonText}>Remove</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    marginVertical: SPACING.sm,
    marginHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    position: 'relative',
  },
  fullOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.md,
    zIndex: 10,
  },
  itemImage: {
    width: SCREEN_WIDTH * 0.25,
    height: SCREEN_WIDTH * 0.3,
    borderRadius: BORDER_RADIUS.md,
    marginRight: SPACING.md,
    backgroundColor: '#000',
  },
  itemDetails: { flex: 1 },
  itemCode: {
    fontSize: SCREEN_WIDTH * 0.042,
    fontWeight: 'bold',
    color: COLORS.secondary,
  },
  itemSku: {
    fontSize: SCREEN_WIDTH * 0.038,
    color: COLORS.secondary,
    marginBottom: SPACING.xs,
  },
  itemAddons: { fontSize: SCREEN_WIDTH * 0.038, color: COLORS.secondary },
  itemPrice: { fontWeight: 'bold', color: COLORS.black, marginTop: SPACING.xs },
});

export default CartItem;
