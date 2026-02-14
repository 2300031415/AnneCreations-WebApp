import React, { memo, useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';

import {
  COLORS,
  buttonPrimary,
  buttonSecondary,
  buttonText,
  buttonSecondaryText,
  SPACING,
} from '../../styles/globals';
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../styles/responsive';
import { API_URL } from '../../config/constants';

// Scaling helpers
const scale = SCREEN_WIDTH / 375;
const scaleSize = (size) => Math.round(size * scale);
const scaleFont = (size) => Math.round(size * scale);

const ProductCard = ({ item, isInWishlist, onToggleWishlist }) => {
  const navigation = useNavigation();
  const [imageError, setImageError] = useState(false);

  const handleClick = useCallback(() => {
    navigation.navigate('ProductScreen', { product_id: item.productModel });
  }, [navigation, item.productModel]);

  let price = "N/A";
  if (Array.isArray(item.options) && item.options.length > 0) {
    const validPrices = item.options
      .map(option => option?.price)
      .filter(price => typeof price === 'number' && !isNaN(price));
    if (validPrices.length > 0) {
      const minPrice = Math.min(...validPrices);
      price = `₹${minPrice}`;
    }
  }

  const placeholder = require('../../assets/placeholder.png');

  return (
    <TouchableOpacity onPress={handleClick} activeOpacity={0.8}>
      <View style={[styles.card, { paddingVertical: SPACING.sm * scale }]}>
        <View style={styles.row}>
          <Image
            source={
              imageError
                ? placeholder
                : { uri: `${API_URL}/${item.image}`, headers: { 'User-Agent': 'Mozilla/5.0' } }
            }
            style={styles.image}
            contentFit="cover"
            placeholder={placeholder}
            onError={() => setImageError(true)}
          />

          <View style={styles.content}>
            <Text style={[styles.text, { fontSize: scaleFont(14) }]}>
              <Text style={[styles.label, { fontSize: scaleFont(14) }]}>Design: </Text>
              {item.sku}
            </Text>
            <Text style={[styles.text, { fontSize: scaleFont(14) }]}>
              <Text style={[styles.label, { fontSize: scaleFont(14) }]}>Design Code: </Text>
              {item.productModel}
            </Text>
            <Text style={[styles.text, { fontSize: scaleFont(14) }]}>
              <Text style={[styles.label, { fontSize: scaleFont(14) }]}>Price: </Text>₹{price}
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={[buttonPrimary, { paddingVertical: 1 }]}
                onPress={handleClick}
                activeOpacity={0.7}
              >
                <Text style={[buttonText, { fontSize: scaleFont(14) }]}>View Details</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[buttonSecondary, { marginLeft: 4, paddingVertical: 2 }]}
                onPress={onToggleWishlist}
                activeOpacity={0.7}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={[buttonSecondaryText, { fontSize: scaleFont(14) }]}>
                    {isInWishlist ? 'Remove ' : 'Add to '}
                  </Text>
                  <Ionicons
                    name={isInWishlist ? 'heart' : 'heart-outline'}
                    size={scaleFont(16)}
                    color={COLORS.primary}
                  />
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

ProductCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    productModel: PropTypes.string.isRequired,
    sku: PropTypes.string.isRequired,
    description: PropTypes.string,
    image: PropTypes.string.isRequired,
    options: PropTypes.arrayOf(
      PropTypes.shape({
        price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      })
    ),
  }).isRequired,
  isInWishlist: PropTypes.bool.isRequired,
  onToggleWishlist: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  card: {
    marginVertical: SPACING.sm * scale,
    borderRadius: SCREEN_WIDTH * 0.02,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: SCREEN_WIDTH * 0.25,
    height: SCREEN_WIDTH * 0.25,
    borderRadius: SCREEN_WIDTH * 0.02,
    marginRight: SCREEN_WIDTH * 0.03,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  text: {
    marginBottom: SCREEN_HEIGHT * 0.001,
    color: COLORS.secondary,
  },
  label: {
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    marginTop: SCREEN_HEIGHT * 0.01,
  },
  flexButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(
  ProductCard,
  (prev, next) => prev.item._id === next.item._id && prev.isInWishlist === next.isInWishlist
);
