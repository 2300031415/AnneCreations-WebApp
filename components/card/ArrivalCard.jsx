import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import { Image } from 'expo-image';

import {
  COLORS,
  SPACING,
  BORDER_RADIUS,
  FONT_SIZES,
} from '../../styles/globals';
import { navigationRef } from '../../services/NavigationService'; // ✅ use navigation ref
import { API_URL } from '../../config/constants';

const ArrivalCard = ({ item }) => {
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (navigationRef.isReady()) {
      navigationRef.navigate('ProductScreen', { product_id: item.productModel });
    } else {
      console.warn('Navigation not ready yet');
    }
  };

  // Fallback placeholder
  const placeholder = require('../../assets/placeholder.png');

  // Image source with optional headers for Cloudflare
  const imageSource = imageError
    ? placeholder
    : {
      uri: `${API_URL}/${item.image}`,
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
    };

  // Get price from first option, fallback to item.price
  const optionPrice =
    Array.isArray(item.options) && item.options.length > 0
      ? item.options[0].price
      : item.price;

  return (
    <View style={styles.cardContainer}>
      <TouchableOpacity
        style={styles.touchable}
        onPress={handleClick}
        activeOpacity={0.8}
        accessible={true}
        accessibilityLabel={`View details for ${item.productModel}`}
      >
        <View style={styles.card}>
          <Image
            source={imageSource}
            style={styles.image}
            contentFit="contain"
            placeholder={placeholder}
            onError={() => setImageError(true)}
          />
          <View style={styles.cardFooter}>
            <View style={styles.priceWrapper}>
              <Text style={styles.code}>{item.productModel}</Text>
            </View>
            <Text style={styles.discountedPrice}>₹{optionPrice}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

ArrivalCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    productModel: PropTypes.string,
    options: PropTypes.arrayOf(
      PropTypes.shape({
        price: PropTypes.number,
        option: PropTypes.shape({
          name: PropTypes.string,
        }),
      })
    ),
  }).isRequired,
};

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    marginVertical: SPACING.sm,
  },
  touchable: {
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  card: {
    borderRadius: BORDER_RADIUS.md,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
    backgroundColor: '#000000',
  },
  image: {
    width: '100%',
    height: 100,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xs,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.primary,
  },
  priceWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discountedPrice: {
    color: COLORS.secondary,
    fontWeight: 'bold',
    fontSize: 10,
    marginRight: 4,
  },
  code: {
    fontSize: 10,
    fontWeight: "bold",
    color: COLORS.secondary,
    maxWidth: '60%',
  },
});

export default React.memo(ArrivalCard);
