import React from 'react';
import { View, Alert, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import PropTypes from 'prop-types';
import {
  COLORS,
  buttonPrimary,
  buttonSecondary,
  buttonSecondaryText,
  buttonText,
  SPACING,
} from '../../styles/globals';
import { SCREEN_WIDTH as width, SCREEN_HEIGHT as height } from '../../styles/responsive';

import { API_URL } from '../../config/constants';
import useWishlist from '../../hooks/wishlistHooks';
import { Image } from 'expo-image'; // <-- expo-image

const WishlistCard = ({ item }) => {
  const navigation = useNavigation();
  const { removeFromWishlist } = useWishlist();

 const handleClick = () => {
  navigation.navigate('Home', { screen: 'ProductScreen', params: { product_id: item.productModel } });
};


  const handleRemove = () => {
    Alert.alert(
      'Confirm',
      'Do you want to remove this item from wishlist?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'OK', onPress: () => removeFromWishlist(item._id) },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: `${API_URL}/${item.image}` }}
        contentFit="contain"
        transition={300}
        cachePolicy="memory-disk"
        placeholder={require('../../assets/placeholder.png')} // optional placeholder
        style={styles.image}
      />

      <View style={styles.details}>
        <Text style={styles.text}>
          <Text style={styles.label}>Design: </Text>
          {item.sku}
        </Text>

        <Text style={styles.text}>
          <Text style={styles.label}>Design Code: </Text>
          {item.productModel}
        </Text>

        <View style={styles.actions}>
          <TouchableOpacity style={buttonPrimary} onPress={handleClick}>
            <Text style={buttonText}>View Details</Text>
          </TouchableOpacity>
          <TouchableOpacity style={buttonSecondary} onPress={handleRemove}>
            <Text style={buttonSecondaryText}>Remove</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

WishlistCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    productModel: PropTypes.string.isRequired,
    sku: PropTypes.string.isRequired,
    description: PropTypes.string,
    image: PropTypes.string.isRequired,
  }).isRequired,
};

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: width * 0.02,
    marginVertical: SPACING.sm,
  },
  image: {
    borderRadius: width * 0.02,
    marginRight: width * 0.04,
    width: 100,
    height: width * 0.25,
    backgroundColor:'#000'
  },
  details: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    fontSize: width * 0.04,
    marginBottom: height * 0.005,
    color: COLORS.secondary,
  },
  label: {
    fontWeight: 'bold',
    fontSize: width * 0.04,
  },
  actions: {
    flexDirection: 'row',
    marginTop: height * 0.01,
    gap: width * 0.01,
  },
});

export default WishlistCard;
