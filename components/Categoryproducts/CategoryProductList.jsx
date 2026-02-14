import React, { useEffect, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, FlatList, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';
import { COLORS, SPACING } from '../../styles/globals';
import useCategoryProducts from '../../hooks/useCategoryProducts';
import ArrivalCard from '../../components/card/ArrivalCard';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CategoryProductList = ({ categoryId }) => {
  const insets = useSafeAreaInsets();
  const flatListRef = useRef(null);

  const { products, pagination, isLoading, error, fetchProducts } = useCategoryProducts();

  // ✅ When category changes: scroll to top + fetch new products
  useEffect(() => {
    if (flatListRef.current) {
      // Scroll to top smoothly
      flatListRef.current.scrollToOffset({ animated: false, offset: 0 });
    }
    fetchProducts(categoryId, 1);
  }, [categoryId, fetchProducts]);

  // ✅ Load next page (infinite scroll)
  const handleLoadMore = useCallback(() => {
    if (!isLoading && pagination?.currentPage < pagination?.totalPages) {
      fetchProducts(categoryId, pagination.currentPage + 1);
    }
  }, [isLoading, pagination, fetchProducts, categoryId]);

  const renderItem = useCallback(
    ({ item }) => (
      <View style={styles.cardWrapper}>
        <ArrivalCard item={item} />
      </View>
    ),
    []
  );

  const hasMore = pagination?.currentPage < pagination?.totalPages;

  return (
    <View style={styles.container}>
      {/* 🟥 Error Message */}
      {error && <Text style={styles.errorText}>{error}</Text>}

      {/* 🟡 Initial Loader */}
      {isLoading && (!products || products.length === 0) ? (
        <ActivityIndicator
          size="large"
          color={COLORS.primary}
          style={styles.loader}
        />
      ) : (
        <FlatList
          ref={flatListRef}
          data={products || []}
          keyExtractor={(item, index) => `${item._id ?? item.product_id}_${index}`}
          renderItem={renderItem}
          numColumns={3}
          columnWrapperStyle={styles.columnWrapper}
          ListFooterComponent={
            hasMore ? (
              <TouchableOpacity
                style={styles.showMoreButton}
                onPress={handleLoadMore}
                disabled={isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.showMoreText}>Show More</Text>
                )}
              </TouchableOpacity>
            ) : null
          }
          ListEmptyComponent={
            !isLoading && (
              <Text style={styles.emptyText}>No products found.</Text>
            )
          }
          initialNumToRender={10}
          windowSize={5}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 80,
          }}
          scrollEventThrottle={16}
        />
      )}
    </View>
  );
};

CategoryProductList.propTypes = {
  categoryId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  loader: {
    marginTop: SPACING.lg,
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: SPACING.lg,
    color: COLORS.secondary,
  },
  cardWrapper: {
    width: '31.3%',
    marginBottom: SPACING.md,
  },
  columnWrapper: {
    justifyContent: 'flex-start',
    gap: 8,
  },
  showMoreButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 12,
    marginHorizontal: SPACING.xl,
    marginTop: SPACING.md,
    marginBottom: SPACING.xl,
    borderRadius: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  showMoreText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  }
});

export default CategoryProductList;
