import React, { useEffect, useMemo, useCallback } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  FlatList,
} from "react-native";

import DownloadCard from "../../components/card/DownloadCard"; // ✅ updated card
import { COLORS, SPACING } from "../../styles/globals";
import { SCREEN_WIDTH } from "../../styles/responsive";
import { useOrder } from "../../hooks/useOrders";

const OrdersList = ({ debouncedQuery }) => {
  const { getOrders, orders, isLoading, currentPage, totalPages } = useOrder();

  useEffect(() => {
    getOrders(1); // ✅ load first page
  }, [getOrders]);

  // Filter orders based on product model or option (machine) name
  const filteredOrders = useMemo(() => {
    const query = (debouncedQuery || "").toLowerCase();

    return orders.filter((order) =>
      order.products.some((p) => {
        const productModel = p.product?.productModel || "";
        const productModelMatch = productModel.toLowerCase().includes(query);

        const optionNameMatch = p.options.some(
          (opt) => (opt.option?.name || "").toLowerCase().includes(query)
        );

        return productModelMatch || optionNameMatch;
      })
    );
  }, [orders, debouncedQuery]);

  // ✅ Flatten products/options into list items for FlatList
  const flatData = useMemo(() => {
    return filteredOrders.flatMap((order) =>
      order.products.flatMap((p) =>
        p.options.map((opt) => ({
          key: `${order._id}-${p.product._id}-${opt.option._id}`,
          product_id: p.product._id,
          option_id: opt.option._id,
          name: opt.option.name,
          model: p.product.productModel,
          date: order.createdAt,
          image: p.product.image,
        }))
      )
    );
  }, [filteredOrders]);

  // ✅ Load more when reaching end
  const loadMore = useCallback(() => {
    if (!isLoading && currentPage < totalPages) {
      getOrders(currentPage + 1);
    }
  }, [isLoading, currentPage, totalPages, getOrders]);

  // Render individual card
  const renderItem = ({ item }) => <DownloadCard item={item} />;

  if (isLoading && currentPage === 1) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <FlatList
      data={flatData}
      renderItem={renderItem}
      keyExtractor={(item) => item.key}
      contentContainerStyle={styles.scrollContainer}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListEmptyComponent={
        <Text style={styles.noDataText}>No orders found.</Text>
      }
      ListFooterComponent={
        isLoading && currentPage > 1 ? (
          <View style={{ padding: 20 }}>
            <ActivityIndicator size="small" color={COLORS.primary} />
          </View>
        ) : null
      }
      keyboardShouldPersistTaps="handled"
    />
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: SPACING.xl + SPACING.md,
  },
  noDataText: {
    textAlign: "center",
    fontSize: SCREEN_WIDTH * 0.045,
    color: COLORS.secondary,
    marginTop: SPACING.xl,
  },
});

export default OrdersList;
