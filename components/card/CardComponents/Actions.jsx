import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Toast from 'react-native-toast-message';
import { buttonPrimary, buttonSecondary, buttonText, buttonSecondaryText, SPACING } from '../../../styles/globals';

const Actions = ({ item, accessToken, isInWishlist, toggleWishlist, handleAddToCart,  cartLoading }) => (
  <View>

   
    <View style={styles.buttonRow}>
      {/* <TouchableOpacity style={[buttonPrimary, styles.actionButton]} onPress={handleBuyNow} disabled={cartLoading}>
        <Text style={buttonText}>{cartLoading ? 'Processing...' : 'Buy Now'}</Text>
      </TouchableOpacity> */}
      <TouchableOpacity style={[buttonSecondary, styles.actionButton]} onPress={handleAddToCart} disabled={cartLoading}>
        <Text style={buttonSecondaryText}>{cartLoading ? 'Adding...' : 'Add to Cart'}</Text>
      </TouchableOpacity>
    </View>
      <View style={styles.centerRow}>
      <TouchableOpacity
        style={[buttonPrimary, styles.wishlistButton]}
        onPress={() => {
          if (!accessToken) {
            Toast.show({ type: 'error', text1: 'Login Required', text2: 'Please login to manage your wishlist.' });
            return;
          }
          toggleWishlist(item);
          Toast.show({
            type: isInWishlist ? 'info' : 'success',
            text1: isInWishlist ? 'Removed from Wishlist' : 'Added to Wishlist',
            text2: `${item.productModel} has been ${isInWishlist ? 'removed from' : 'added to'} your wishlist.` },
          );
        }}
      >
        <Text style={buttonText}>{isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}</Text>
      </TouchableOpacity>
    </View>
  </View>
);

const styles = StyleSheet.create({
  centerRow: { marginTop: 20, flexDirection: 'row', justifyContent: 'center' },
  wishlistButton: { width: '70%', paddingHorizontal: 10, paddingVertical: 12 },
  buttonRow: { flexDirection: 'row', justifyContent: 'center', marginTop: SPACING.lg },
  actionButton: { width: '70%', paddingHorizontal: 10, paddingVertical: 12 },
});

export default Actions;
