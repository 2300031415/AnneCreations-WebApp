import React, { useEffect, useState } from 'react';
import { StyleSheet, ScrollView, Text, ActivityIndicator, View } from 'react-native';
import { useRoute } from '@react-navigation/native';

import Header from '../../components/Header/Header';
import Card from '../../components/card/CardComponents/Card';
import { useProductStore } from '../../store/Product';
import { container, SPACING } from '../../styles/globals';
import useCart from '../../hooks/usecart';

const ProductScreen = () => {
  const route = useRoute();
  const { product_id } = route.params || {}; // ✅ safe destructuring

  const { cartLoading } = useCart(); // ✅ track cart actions
  const { fetchProductById, productDetail, error, isProductDetailLoading, resetProductDetailLoading } = useProductStore();

  const [selectedItems, setSelectedItems] = useState([]);

  // ✅ Fetch product once on mount (or when product_id changes)
  useEffect(() => {
    if (product_id) {
      fetchProductById(product_id);
    }
  }, [product_id]);

  // ✅ Show loader if fetching product or cart updating
  const showLoader = isProductDetailLoading || cartLoading;

  return (
    <>
      <Header />

      {showLoader ? (
        <View style={styles.fullLoader}>
          <ActivityIndicator size="large" color="#FFB729" />
        </View>
      ) : (
        <ScrollView style={container}>
          {error ? (
            <Text style={styles.errorText}>{error}</Text>
          ) : productDetail && productDetail.productModel === product_id ? (
            <Card
              key={productDetail._id}
              item={productDetail}
              selectedItems={selectedItems}
              setSelectedItems={setSelectedItems}
            />
          ) : (
            <View style={styles.fullLoader}>
          <ActivityIndicator size="large" color="#FFB729" />
        </View>
          )}
        </ScrollView>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  errorText: {
    color: 'red',
    fontSize: 16,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  fullLoader: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  noProductText: {
    textAlign: 'center',
    marginTop: SPACING.lg,
    fontSize: 16,
    color: '#333',
  },
});

export default ProductScreen;
