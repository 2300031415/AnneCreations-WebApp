import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image as RNImage } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BORDER_RADIUS, COLORS, SPACING } from '../../styles/globals';
import useCategoryProducts from '../../hooks/useCategoryProducts';
import PropTypes from 'prop-types';
import { API_URL } from '../../config/constants';
import { Image } from 'expo-image'; // ✅ keep expo-image

const CategoryCard = ({ item }) => {
  const navigation = useNavigation();
  const { fetchProducts } = useCategoryProducts();

  const [imageUri, setImageUri] = useState(`${API_URL}/${item.image}`);
  const fallbackImage = require('../../assets/butterflyimg.webp'); // local fallback

  const handleClick = async () => {
    try {
      await fetchProducts(item._id);
      navigation.navigate('Designs', {
        category_id: item._id,
        category_name: item.name,
      });
    } catch (e) {
      console.error('Failed to fetch category products:', e);
    }
  };

  return (
    <TouchableOpacity activeOpacity={0.5} onPress={handleClick}>
      <View style={styles.container}>
        <View style={styles.card} key={item._id}>
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.image}
              contentFit="contain"
              transition={300}
              cachePolicy="memory-disk"
              onError={() => setImageUri(null)} // fallback to local
            />
          ) : (
            <RNImage source={fallbackImage} style={styles.image} resizeMode="contain" />
          )}
        </View>
        <Text style={styles.title} numberOfLines={2}>
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

CategoryCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string.isRequired,
    image: PropTypes.string,
  }).isRequired,
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginHorizontal: SPACING.sm,
  },
  card: {
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    width: 60,
    height: 60,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  image: {
    width: 40,
    height: 40,
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    width: 60,
    flexWrap: 'wrap',
    lineHeight: 12,
    marginTop: 5,
  },
});

export default React.memo(CategoryCard);
