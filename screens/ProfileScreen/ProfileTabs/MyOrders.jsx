import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Header from '../../../components/Header/Header';
import Backbtn from '../../../components/Backbtn';
import { container, COLORS, SPACING, BORDER_RADIUS } from '../../../styles/globals';
import { useOrderStore } from '../../../store/OrderStore'; // ✅ direct import
import { API_URL } from '../../../config/constants';
import { Image } from 'expo-image';
import DownloadButton from '../../../components/card/Downloadbtn';
import { Ionicons } from '@expo/vector-icons';
const MyOrders = () => {
  const navigation = useNavigation();
  const {
    orders,
    fetchOrders,
    currentPage,
    totalPages,
    isLoading,
  } = useOrderStore();

  useEffect(() => {
    fetchOrders(1); // ✅ load first page
  }, []);

  // Load more when reaching end
  const loadMore = () => {
    if (!isLoading && currentPage < totalPages) {
      fetchOrders(currentPage + 1);
    }
  };

  // Render individual product
  const renderProduct = (product) => (
    <View key={product.product._id} style={styles.productCard}>
      <Pressable
        style={styles.productRow}
        onPress={() =>
          navigation.navigate('Home', {
            screen: 'ProductScreen',
            params: { product_id: product.product.productModel },
          })
        }
      >
        <Image
          source={{ uri: `${API_URL}/${product.product.image}` }}
          style={styles.productImage}
          contentFit="contain"
          transition={300}
          cachePolicy="memory-disk"
          placeholder={require('../../../assets/placeholder.png')}
        />
        <View style={styles.productInfo}>
          <Text style={styles.productTitle}>{product.product.sku}</Text>
          <Text style={styles.productSub}>{product.product.productModel}</Text>
        </View>
      </Pressable>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {product.options.map((opt) => (
          <View key={opt.option._id} style={styles.optionRow}>
            <Text style={styles.optionText}>
              {opt.option.name} — ₹{opt.price}
            </Text>
            <View style={{ width: '30%' }}>
              <DownloadButton
                product_id={product.product._id}
                option_id={opt.option._id}
                fileName={opt.option.name}
                ProductModel={product.product.productModel}
                showIcon={true}
              />
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.subtotalText}>Subtotal: ₹{product.subtotal}</Text>
    </View>
  );

  // Render each order
  const renderOrder = ({ item }) => (
    <View style={styles.orderCard}>
      {/* Order Header */}
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order ID: {item.orderNumber}</Text>
        <Text style={styles.orderDate}>
          Ordered on {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
        </Text>
        <Text style={styles.orderStatus}>
          Status: {item.orderStatus.toUpperCase()}
        </Text>
      </View>

      {/* Products */}
      <ScrollView>
        {item.products.map((product) => renderProduct(product))}
      </ScrollView>

      {/* Payment Section */}
      <View style={styles.paymentSection}>
        <Text style={styles.sectionTitle}>Payment Details</Text>
        <Text style={styles.paymentText}>Method: {item.payment.method}</Text>
        <Text style={styles.paymentText}>Paid Amount: ₹{item.totalAmount}</Text>
      </View>

      {/* Shipping Address */}
      {/* <View style={styles.addressSection}>
        <Text style={styles.sectionTitle}>Shipping Address</Text>
        <Text style={styles.addressText}>
          {item.payment.firstName} {item.payment.lastName}
        </Text>
        <Text style={styles.addressText}>
          {item.payment.address1} {item.payment.address2}
        </Text>
        <Text style={styles.addressText}>
          {item.payment.city}, {item.payment.zone || 'N/A'}
        </Text>
        <Text style={styles.addressText}>
          Country: {item.payment.country || 'N/A'} - {item.payment.postcode}
        </Text>
      </View> */}

      {/* Footer */}
      <View style={styles.orderFooter}>
        <Text style={styles.totalText}>Total Paid: ₹{item.totalAmount}</Text>
      </View>
    </View>
  );

  return (
    <>
      <Header showBack={true} />
      <View style={container}>
        <View style={styles.headerRow}>
          <View style={styles.backBtnContainer} />
          <Text style={styles.headerTitle}>My Orders</Text>
          <View style={styles.placeholder} />
        </View>

        <FlatList
          data={orders || []}
          renderItem={renderOrder}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.list}
          onEndReached={loadMore} // ✅ lazy load trigger
          onEndReachedThreshold={0.5} // trigger when 50% from bottom
          ListFooterComponent={
            isLoading ? (
              <View style={{ padding: 20 }}>
                <ActivityIndicator size="small" color={COLORS.primary} />
              </View>
            ) : null
          }
          ListEmptyComponent={
            !isLoading ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No orders found</Text>
              </View>
            ) : null
          }
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.md,
    justifyContent: 'space-between',
  },
  backBtnContainer: { width: 50 },
  headerTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.secondary,
    textAlign: 'center',
  },
  placeholder: { width: 50 },
  list: { paddingBottom: SPACING.lg },

  orderCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderHeader: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
    paddingBottom: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  orderStatus: { fontSize: 12, color: COLORS.secondary },
  orderDate: { fontSize: 13, color: COLORS.secondary, marginTop: 2 },
  orderId: {
    fontSize: 14,
    color: COLORS.secondary,
    fontWeight: '700',
    marginTop: 2,
  },

  productCard: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayLight,
    paddingBottom: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  productRow: { flexDirection: 'row', marginBottom: SPACING.sm },
  productImage: {
    width: 70,
    height: 70,
    borderRadius: BORDER_RADIUS.sm,
    marginRight: SPACING.sm,
    backgroundColor: COLORS.grayLight,
  },
  productInfo: { flex: 1 },
  productTitle: { fontSize: 14, fontWeight: '700', color: COLORS.secondary },
  productSub: { fontSize: 12, color: COLORS.gray },

  optionsContainer: { marginVertical: SPACING.xs },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.xs,
  },
  optionText: { fontSize: 12, color: COLORS.secondary },
  subtotalText: { fontSize: 13, color: COLORS.secondary, marginTop: SPACING.sm },

  paymentSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.grayLight,
    paddingTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: COLORS.secondary, marginBottom: 4 },
  paymentText: { fontSize: 13, color: COLORS.secondary, marginBottom: 2 },

  addressSection: {
    borderTopWidth: 1,
    borderTopColor: COLORS.grayLight,
    paddingTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  addressText: { fontSize: 13, color: COLORS.secondary, marginBottom: 2 },

  orderFooter: {
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderTopColor: COLORS.grayLight,
    paddingTop: SPACING.sm,
    marginTop: SPACING.sm,
  },
  totalText: { fontSize: 15, fontWeight: '700', color: COLORS.primary },

  // ✅ Empty state styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.secondary,
  },
  backButton: {
    padding: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    width: 50,
  },
});

export default MyOrders;
